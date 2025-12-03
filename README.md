# 🎨 AI Sketch Artist

> Transform your photos into stunning pencil sketches instantly using the power of Computer Vision.

![Python](https://img.shields.io/badge/Python-3.9+-blue.svg)
![Flask](https://img.shields.io/badge/Flask-3.0.0-green.svg)
![OpenCV](https://img.shields.io/badge/OpenCV-Computer%20Vision-red.svg)
![Docker](https://img.shields.io/badge/Docker-Enabled-blue.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

## 📖 About

**AI Sketch Artist** is a web application that leverages OpenCV and Python to convert uploaded photographs into realistic pencil sketches. The application processes images in real-time using a classic "color dodge" blending technique to simulate the strokes of a pencil.

It features a clean, responsive frontend and a robust Flask backend, all containerized with Docker for easy deployment.

## ✨ Features

-   **Instant Conversion**: Upload an image and get the sketch result in seconds.
-   **Privacy First**: Images are processed in memory and never saved to the server's disk.
-   **High-Quality Output**: Uses advanced OpenCV algorithms for realistic sketch effects.
-   **Responsive Design**: Works seamlessly on desktop and mobile devices.
-   **Dockerized**: Ready to deploy anywhere with Docker Compose.

## 🛠️ Tech Stack

### Backend
-   **Python 3.9+**
-   **Flask**: REST API framework.
-   **OpenCV**: For image processing algorithms.
-   **NumPy**: For efficient array manipulations.
-   **Gunicorn**: Production-grade WSGI server.

### Frontend
-   **HTML5 & CSS3**: Modern, responsive UI.
-   **JavaScript**: Handles image uploads and API communication.
-   **Nginx**: Serves static files (in production Docker setup).

### DevOps
-   **Docker & Docker Compose**: Container orchestration.

## 🚀 Getting Started

### Prerequisites
-   [Docker](https://www.docker.com/get-started) and [Docker Compose](https://docs.docker.com/compose/install/) installed on your machine.

### Installation & Running

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/image-sketch-app.git
    cd image_sketch_app
    ```

2.  **Start the application**
    ```bash
    docker-compose up --build
    ```

3.  **Access the App**
    Open your browser and navigate to:
    ```
    http://localhost:8080
    ```

## 🧠 How It Works

The "pencil sketch" effect is achieved through a sequence of image processing steps using OpenCV:

1.  **Grayscale Conversion**: The image is converted to black and white.
2.  **Inversion**: The grayscale image is inverted (negative).
3.  **Gaussian Blur**: The inverted image is blurred to smooth out details.
4.  **Color Dodge**: The grayscale image is divided by the inverted blurred image. This enhances the edges and creates the sketch-like appearance.

## 🔌 API Documentation

The backend exposes a simple REST API:

### `POST /process_image`

Uploads an image for processing.

-   **Headers**: `Content-Type: multipart/form-data`
-   **Body**: `image` (File)
-   **Response**: Returns the processed JPEG image.

### `GET /health`

Health check endpoint.

-   **Response**: `200 OK`

## 📂 Project Structure

```
image_sketch_app/
├── backend/                # Flask API
│   ├── app.py              # Main application logic
│   ├── Dockerfile          # Backend container config
│   └── requirements.txt    # Python dependencies
├── frontend/               # Static Frontend
│   ├── index.html          # Main UI
│   ├── style.css           # Styles
│   ├── script.js           # Frontend logic
│   └── Dockerfile          # Frontend container config
├── docker-compose.yml      # Orchestration config
├── INTERVIEW_QA.md         # Interview questions related to this project
└── README.md               # Project documentation
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the project
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
