from flask import Flask, request, send_file
from flask_cors import CORS
import cv2
import numpy as np
import io

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

def convert_to_sketch(image_stream):
    # Read image from stream
    file_bytes = np.frombuffer(image_stream.read(), np.uint8)
    img = cv2.imdecode(file_bytes, cv2.IMREAD_COLOR)
    
    if img is None:
        return None

    # 1. Convert to Grayscale
    gray_img = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    
    # 2. Invert the grayscale image
    inverted_img = 255 - gray_img
    
    # 3. Apply Gaussian Blur
    blurred_img = cv2.GaussianBlur(inverted_img, (21, 21), 0)
    
    # 4. Invert the blurred image
    inverted_blurred = 255 - blurred_img
    
    # 5. Create the pencil sketch by dividing the grayscale by the inverted blurred image
    sketch_img = cv2.divide(gray_img, inverted_blurred, scale=256.0)
    
    # Encode back to JPEG
    _, buffer = cv2.imencode('.jpg', sketch_img)
    return io.BytesIO(buffer)

@app.route('/process_image', methods=['POST'])
def process_image():
    if 'image' not in request.files:
        return "No image uploaded", 400
    
    file = request.files['image']
    if file.filename == '':
        return "No image selected", 400

    sketch_stream = convert_to_sketch(file.stream)
    
    if sketch_stream is None:
        return "Could not process image", 500

    return send_file(sketch_stream, mimetype='image/jpeg')

@app.route('/health', methods=['GET'])
def health():
    return "OK", 200

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
