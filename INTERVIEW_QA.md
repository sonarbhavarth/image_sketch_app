# AI Sketch Artist - Interview Q&A

This document contains a list of potential interview questions and answers related to the "AI Sketch Artist" project. These are categorized into **Easy** and **Complex** levels to help you prepare for different depths of inquiry.

---

## Easy Level Questions

### 1. Can you explain the architecture of this application?
**Answer:**
The application follows a standard **Client-Server architecture** containerized using Docker.
- **Frontend:** A static web page (HTML, CSS, JS) served by **Nginx**. It handles user interaction, image selection, and displaying results.
- **Backend:** A **Flask** (Python) API. It exposes a REST endpoint (`/process_image`) that accepts an image file, processes it, and returns the modified image.
- **Communication:** The frontend sends HTTP POST requests to the backend using the JavaScript `fetch` API.
- **Deployment:** Both services are defined in `docker-compose.yml`, allowing them to run in isolated containers on a shared network.

### 2. Why did you choose Flask for the backend?
**Answer:**
I chose Flask because it is a **lightweight** and **micro-framework** for Python.
- It is easy to set up for simple API endpoints without the overhead of a larger framework like Django.
- Python is the standard language for computer vision tasks (using OpenCV), so integrating the image processing logic with the web server is seamless in Flask.

### 3. How does the image processing work?
**Answer:**
The image processing uses the **OpenCV** library (`cv2`). The "pencil sketch" effect is achieved through these steps:
1.  **Grayscale:** Convert the color image to black and white.
2.  **Invert:** Invert the grayscale image (negative).
3.  **Blur:** Apply a Gaussian Blur to the inverted image.
4.  **Color Dodge:** Blend the original grayscale image with the blurred inverted image using a division operation. This highlights the edges and creates the sketch effect.

### 4. What is the purpose of `docker-compose.yml`?
**Answer:**
`docker-compose.yml` is a configuration file that allows us to define and run multiple Docker containers as a single application.
- It specifies the services (`frontend` and `backend`).
- It defines how to build them (paths to Dockerfiles).
- It maps ports (e.g., exposing port 5000 for the API).
- It sets up a shared network so the containers can communicate if needed (though in this client-side rendering setup, the browser communicates directly with the exposed ports).

---

## Complex Level Questions

### 1. How would you handle high traffic for this application? (Scaling)
**Answer:**
To scale this application, I would focus on the backend since image processing is CPU-intensive.
- **Horizontal Scaling:** Deploy multiple instances of the backend container behind a **Load Balancer** (like Nginx or AWS ALB).
- **Asynchronous Processing:** Instead of processing the image synchronously (blocking the request), I would use a message queue (like **RabbitMQ** or **Redis**) and a worker system (like **Celery**).
    1.  User uploads image -> API pushes task to Queue -> Returns "Job ID".
    2.  Worker picks up task -> Processes image -> Saves to S3/Cloud Storage.
    3.  Frontend polls for status or receives a WebSocket notification when done.
- **Caching:** If users upload the same image often, we could hash the input image and cache the result, though this is less likely for this specific use case.

### 2. Why do we need CORS (`flask_cors`)?
**Answer:**
**CORS (Cross-Origin Resource Sharing)** is a browser security feature.
- By default, browsers block web pages from making API requests to a different domain or port than the one served the page.
- In our local setup, the frontend is on `localhost:8080` and the backend is on `localhost:5000`. These are considered different "origins".
- `flask_cors` adds the necessary HTTP headers (`Access-Control-Allow-Origin`) to the backend responses, telling the browser that it is safe to allow the frontend to access the resources.

### 3. The Docker image size for Python/OpenCV can be large. How would you optimize it?
**Answer:**
- **Base Image:** Use `python:3.9-slim` or `alpine` (though Alpine can have compatibility issues with C extensions like numpy/opencv). `slim` is a good balance.
- **Multi-stage Builds:** Use a multi-stage build to compile dependencies in a builder stage and copy only the necessary artifacts to the final runtime image.
- **Headless OpenCV:** Use `opencv-python-headless` instead of the full `opencv-python` package. The "headless" version removes GUI dependencies (like Qt) which are not needed for a server-side application, significantly reducing size.
- **Layer Caching:** Order Dockerfile instructions to maximize cache hits (e.g., copy `requirements.txt` and install dependencies *before* copying the source code).

### 4. How would you secure this application for production?
**Answer:**
- **Input Validation:** Strictly validate the uploaded file type (ensure it's actually an image) and size to prevent DoS attacks via massive files.
- **HTTPS:** Serve both frontend and backend over HTTPS using SSL/TLS certificates (e.g., using Let's Encrypt and a reverse proxy like Nginx or Traefik).
- **Rate Limiting:** Implement rate limiting on the API to prevent abuse.
- **Non-root User:** Run the application inside the Docker container as a non-root user to limit privileges if the container is compromised.
- **Secrets Management:** Do not hardcode secrets. Use environment variables or a secrets manager.

### 5. Explain the `cv2.divide` operation in the sketch algorithm. Why does it work?
**Answer:**
The core of the sketch effect is the **Color Dodge** blending mode.
- Mathematically, Color Dodge is defined as `Target = Base / (1 - Blend)`.
- In our code: `sketch_img = cv2.divide(gray_img, 255 - blurred_img, scale=256.0)`.
- Here, `gray_img` is the Base, and `blurred_img` is the inverted version of the Blend layer.
- By dividing the grayscale image by the inverted blurred version, we essentially brighten the image significantly where the blur is similar to the original (flat areas) and keep it dark where they differ (edges). This creates the high-contrast, pencil-stroke look.
