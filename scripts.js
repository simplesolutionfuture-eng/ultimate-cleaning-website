// Functionality for Before/After Slider
const slider = document.querySelector('.slider');
const beforeImage = document.querySelector('.before');
const afterImage = document.querySelector('.after');
let isDragging = false;

// Start dragging for slider
slider.addEventListener('mousedown', (e) => {
    isDragging = true;
});

// Stop dragging
window.addEventListener('mouseup', () => {
    isDragging = false;
});

// Handle dragging logic
slider.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const sliderWidth = slider.offsetWidth;
    const mouseX = e.pageX - slider.offsetLeft;
    const percentage = mouseX / sliderWidth;
    const afterWidth = percentage * 100;

    afterImage.style.width = afterWidth + '%';
});

// Form Validation
const form = document.querySelector('.contact-form');
form.addEventListener('submit', (e) => {
    const name = form.querySelector('input[name="name"]').value;
    const email = form.querySelector('input[name="email"]').value;
    const message = form.querySelector('textarea[name="message"]').value;

    if (!name || !email || !message) {
        e.preventDefault();
        alert('Please fill in all fields.');
    } else {
        // Simple email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            e.preventDefault();
            alert('Please enter a valid email address.');
        }
    }
});

// WhatsApp Integration
const whatsappButton = document.querySelector('.whatsapp-button');
whatsappButton.addEventListener('click', () => {
    const message = encodeURIComponent('Hello! I am interested in your services.');
    window.open(`https://wa.me/1234567890?text=${message}`, '_blank');
});