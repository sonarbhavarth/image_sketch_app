const imageInput = document.getElementById('imageInput');
const inputImage = document.getElementById('inputImage');
const inputPlaceholder = document.getElementById('inputPlaceholder');
const convertBtn = document.getElementById('convertBtn');
const outputImage = document.getElementById('outputImage');
const outputPlaceholder = document.getElementById('outputPlaceholder');
const loader = document.getElementById('loader');
const uploadText = document.getElementById('uploadText');

// Replace this with your actual backend URL if different
// When running in Docker Compose, localhost usually works if port mapped,
// but for production, this would be an env var.
const API_URL = 'http://localhost:5000/process_image'; 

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
    const file = imageInput.files[0];
    if (!file) return;

    // UI State: Loading
    convertBtn.disabled = true;
    convertBtn.innerHTML = '<span>Processing...</span>';
    outputPlaceholder.style.display = 'none';
    outputImage.style.display = 'none';
    loader.style.display = 'block';

    const formData = new FormData();
    formData.append('image', file);

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const blob = await response.blob();
        const imageUrl = URL.createObjectURL(blob);

        outputImage.src = imageUrl;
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
