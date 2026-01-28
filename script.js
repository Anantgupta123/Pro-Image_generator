// DOM elements
const promptTextarea = document.getElementById('prompt');
const styleSelect = document.getElementById('style');
const sizeSelect = document.getElementById('size');
const generateBtn = document.getElementById('generate');
const loadingDiv = document.getElementById('loading');
const resultDiv = document.getElementById('result');
const generatedImage = document.getElementById('generatedImage');
const downloadBtn = document.getElementById('download');

// Event listeners
generateBtn.addEventListener('click', generateImage);
downloadBtn.addEventListener('click', downloadImage);

// Generate image function
async function generateImage() {
    const prompt = promptTextarea.value.trim();
    const style = styleSelect.value;
    const size = sizeSelect.value;

    // Validate prompt
    if (!prompt) {
        alert('Please enter a prompt for your image.');
        return;
    }

    // Create final prompt
    const finalPrompt = `${prompt}, in ${style} style`;

    // Show loading
    showLoading();

    try {
        // Call AI image API
        const imageUrl = await callImageAPI(finalPrompt, size);

        // Show result
        showResult(imageUrl);
    } catch (error) {
        console.error('Error generating image:', error);
        alert('Failed to generate image. Please try again.');
        hideLoading();
    }
}

// Call AI image API (placeholder - replace with actual API)
async function callImageAPI(prompt, size) {
    // This is a placeholder. In a real implementation, you would call an actual AI image API
    // For example, OpenAI's DALL-E API or similar

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // For demo purposes, return a random image from Lorem Picsum
    // In reality, this would be the URL returned by the AI API
    return `https://picsum.photos/${size}/${size}?random=${Date.now()}`;
}

// Show loading animation
function showLoading() {
    loadingDiv.classList.remove('hidden');
    resultDiv.classList.add('hidden');
    generateBtn.disabled = true;
}

// Hide loading animation
function hideLoading() {
    loadingDiv.classList.add('hidden');
    generateBtn.disabled = false;
}

// Show generated image
function showResult(imageUrl) {
    generatedImage.src = imageUrl;
    resultDiv.classList.remove('hidden');
    hideLoading();
}

// Download image
function downloadImage() {
    const link = document.createElement('a');
    link.href = generatedImage.src;
    link.download = 'generated-image.jpg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
