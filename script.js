const imageInput = document.getElementById('imageInput');
const inputImage = document.getElementById('inputImage');
const inputPlaceholder = document.getElementById('inputPlaceholder');
const convertBtn = document.getElementById('convertBtn');
const outputImage = document.getElementById('outputImage');
const outputPlaceholder = document.getElementById('outputPlaceholder');
const loader = document.getElementById('loader');
const uploadText = document.getElementById('uploadText');

imageInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            inputImage.src = e.target.result;
            inputImage.style.display = 'block';
            inputPlaceholder.style.display = 'none';
            convertBtn.disabled = false;
            uploadText.textContent = "Change Image";
            
            // Reset output
            outputImage.style.display = 'none';
            outputPlaceholder.style.display = 'flex';
        }
        reader.readAsDataURL(file);
    }
});

convertBtn.addEventListener('click', async function() {
    if (!inputImage.src) return;

    // UI State: Loading
    convertBtn.disabled = true;
    convertBtn.innerHTML = '<span>Processing...</span>';
    outputPlaceholder.style.display = 'none';
    outputImage.style.display = 'none';
    loader.style.display = 'block';

    try {
        // Give UI a moment to update before blocking with heavy calc
        await new Promise(r => setTimeout(r, 100));
        
        const sketchUrl = applyPencilSketch(inputImage);
        
        outputImage.src = sketchUrl;
        outputImage.style.display = 'block';
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to process image. Please try again.');
        outputPlaceholder.style.display = 'flex';
        outputPlaceholder.innerHTML = '<span>Error processing image</span>';
    } finally {
        // UI State: Reset
        loader.style.display = 'none';
        convertBtn.disabled = false;
        convertBtn.innerHTML = `
            <span>Convert</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        `;
    }
});

function applyPencilSketch(imgElement) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    const width = imgElement.naturalWidth;
    const height = imgElement.naturalHeight;
    
    canvas.width = width;
    canvas.height = height;
    
    // Draw original image
    ctx.drawImage(imgElement, 0, 0, width, height);
    
    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data; // RGBA array
    
    // 1. Grayscale & 2. Invert
    // We'll store gray values to process next steps
    const grayBuffer = new Uint8ClampedArray(width * height);
    const invertedBuffer = new Uint8ClampedArray(width * height);
    
    for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        
        // Grayscale (Luminosity method)
        const gray = 0.299 * r + 0.587 * g + 0.114 * b;
        grayBuffer[i / 4] = gray;
        
        // Invert
        invertedBuffer[i / 4] = 255 - gray;
    }

    // 3. Gaussian Blur on Inverted Image
    // A simple approximation or box blur can work, but for "pencil" look, 
    // a proper gaussian blur is better. Here we use a simplified stack blur or multi-pass box blur.
    // For performance in JS, we'll use a 2-pass box blur which approximates Gaussian.
    const blurredInverted = boxBlur(invertedBuffer, width, height, 10); // Radius 10

    // 4. Color Dodge
    // Blend grayscale with blurred inverted
    for (let i = 0; i < data.length; i += 4) {
        const gray = grayBuffer[i / 4];
        const blurInv = blurredInverted[i / 4];
        
        // Color Dodge formula: result = content / (1 - mask)
        // implemented as: min(255, image * 256 / (255 - mask + 1)) 
        // Note: OpenCV divides by (255 - mask)
        
        let value = 0;
        if (blurInv === 255) {
            value = 255;
        } else {
            value = Math.min(255, (gray << 8) / (255 - blurInv));
        }
        
        // Write to canvas data
        data[i] = value;
        data[i + 1] = value;
        data[i + 2] = value;
        // Alpha (data[i+3]) remains unchanged (usually 255)
    }

    ctx.putImageData(imageData, 0, 0);
    return canvas.toDataURL('image/jpeg', 0.9);
}

// Simple Box Blur implementation for single channel (Uint8)
function boxBlur(source, w, h, radius) {
    const target = new Uint8ClampedArray(source.length);
    // Horizontal pass
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            let sum = 0;
            let count = 0;
            for (let k = -radius; k <= radius; k++) {
                const px = Math.min(Math.max(x + k, 0), w - 1);
                sum += source[y * w + px];
                count++;
            }
            target[y * w + x] = sum / count;
        }
    }
    
    // Vertical pass (in-place on target? No, standard separability needs older state, 
    // but typically we ping-pong. Let's just do another pass from target to final.)
    const final = new Uint8ClampedArray(source.length);
    for (let x = 0; x < w; x++) {
        for (let y = 0; y < h; y++) {
            let sum = 0;
            let count = 0;
            for (let k = -radius; k <= radius; k++) {
                const py = Math.min(Math.max(y + k, 0), h - 1);
                sum += target[py * w + x];
                count++;
            }
            final[y * w + x] = sum / count;
        }
    }
    return final;
}
