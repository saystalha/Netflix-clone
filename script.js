// Theme Toggle Logic
const themeToggleBtn = document.getElementById('themeToggleBtn');
const body = document.body;

// Load saved theme
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') {
    body.classList.remove('dark-theme');
    body.classList.add('light-theme');
}

themeToggleBtn.addEventListener('click', () => {
    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        localStorage.setItem('portfolio-theme', 'light');
    } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        localStorage.setItem('portfolio-theme', 'dark');
    }
});

// Mobile Navigation Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

// Close mobile menu on clicking any navigation link
const mobileNavLinks = mobileMenu.querySelectorAll('a');
mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
});

// Interactive Lab Navigation
const labItems = document.querySelectorAll('.lab-item');
const labIframe = document.getElementById('labIframe');
const browserAddress = document.getElementById('browserAddress');
const launchLabBtn = document.getElementById('launchLabBtn');

labItems.forEach(item => {
    item.addEventListener('click', () => {
        // Remove active class from all
        labItems.forEach(i => i.classList.remove('active'));
        
        // Add active class to clicked item
        item.classList.add('active');
        
        // Update Iframe Source
        const targetUrl = item.getAttribute('data-url');
        labIframe.src = targetUrl;
        
        // Update UI Display Elements
        browserAddress.textContent = targetUrl;
        launchLabBtn.href = targetUrl;
    });
});

// Contact Form Handling
function handleContactSubmit(event) {
    event.preventDefault();
    const successMsg = document.getElementById('contactSuccess');
    
    // Simulate sending message
    successMsg.style.display = 'block';
    
    setTimeout(() => {
        successMsg.style.display = 'none';
        document.getElementById('contactForm').reset();
    }, 4000);
}
