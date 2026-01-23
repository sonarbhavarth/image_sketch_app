# 🎨 AI Sketch Artist

> Transform your photos into stunning pencil sketches instantly using client-side JavaScript.

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)
![HTML5](https://img.shields.io/badge/HTML5-Canvas-orange.svg)
![License](https://img.shields.io/badge/License-MIT-blue.svg)

## 📖 About

**AI Sketch Artist** is a web application that converts uploaded photographs into realistic pencil sketches completely in your browser. It uses HTML5 Canvas and JavaScript to process images in real-time, ensuring optimal privacy and speed.

**No data is sent to any server.**

## ✨ Features

-   **Instant Conversion**: Real-time processing in the browser.
-   **Privacy First**: Images never leave your device.
-   **High-Quality Output**: Uses custom JavaScript implementation of "Color Dodge" blending.
-   **Responsive Design**: Works seamlessly on desktop and mobile devices.

## 🛠️ Tech Stack

-   **HTML5 & CSS3**: Modern, responsive UI.
-   **JavaScript**: Canvas API for image processing.

## 🚀 Getting Started

### Running Locally

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/image-sketch-app.git
    ```

2.  **Open index.html**
    Simply double-click `index.html` to open it in your browser. No server required!

### Hosting on GitHub Pages

1.  Push this repository to GitHub.
2.  Go to **Settings** > **Pages**.
3.  Select the `main` branch as the source.
4.  Your site will be live at `https://yourusername.github.io/image_sketch_app/`.

## 🧠 How It Works

The "pencil sketch" effect is achieved through a sequence of canvas manipulations:

1.  **Grayscale**: `L = 0.299R + 0.587G + 0.114B`
2.  **Inversion**: `255 - L`
3.  **Gaussian Blur**: A 2-pass box blur approximation.
4.  **Color Dodge**: Blends the grayscale image with the inverted blurred version.

## 📂 Project Structure

```
image_sketch_app/
├── index.html          # Main UI
├── style.css           # Styles
├── script.js           # Sketch Logic
└── README.md           # Documentation
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
