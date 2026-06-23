// FAQ Accordion Toggle
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const faqHeader = item.querySelector('.faqbox');
    
    faqHeader.addEventListener('click', () => {
        // Toggle active class on current item
        const isActive = item.classList.contains('active');
        
        // Close all other items (accordion behavior)
        faqItems.forEach(otherItem => {
            otherItem.classList.remove('active');
        });
        
        // If it wasn't active, open it
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Carousel Scroll Navigation
const carousel = document.getElementById('movieCarousel');
const prevBtn = document.getElementById('carouselPrevBtn');
const nextBtn = document.getElementById('carouselNextBtn');

if (carousel && prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        // Scroll left by width of two cards
        carousel.scrollLeft -= 380;
    });

    nextBtn.addEventListener('click', () => {
        // Scroll right by width of two cards
        carousel.scrollLeft += 380;
    });
}

// Video Player Modal Logic
const cards = document.querySelectorAll('.trendingpics .card');
const videoModal = document.getElementById('videoModal');
const modalVideoPlayer = document.getElementById('modalVideoPlayer');
const modalMovieTitle = document.getElementById('modalMovieTitle');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalPlayToggle = document.getElementById('modalPlayToggle');

cards.forEach(card => {
    card.addEventListener('click', () => {
        const videoSrc = card.getAttribute('data-video');
        const movieTitle = card.getAttribute('data-title');
        
        if (videoModal && modalVideoPlayer && modalMovieTitle) {
            modalMovieTitle.textContent = movieTitle || "Movie Trailer";
            modalVideoPlayer.src = videoSrc;
            modalVideoPlayer.load();
            videoModal.classList.add('active');
            modalVideoPlayer.play().catch(err => {
                console.log("Auto play prevented:", err);
            });
            if (modalPlayToggle) modalPlayToggle.textContent = "Pause";
        }
    });
});

function closeVideoModal() {
    if (videoModal && modalVideoPlayer) {
        modalVideoPlayer.pause();
        modalVideoPlayer.src = "";
        videoModal.classList.remove('active');
    }
}

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeVideoModal);
}

// Close modals when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === videoModal) {
        closeVideoModal();
    }
    if (e.target === signinModal) {
        closeSigninModal();
    }
});

// Play/Pause Toggle in Modal
if (modalPlayToggle && modalVideoPlayer) {
    modalPlayToggle.addEventListener('click', () => {
        if (modalVideoPlayer.paused) {
            modalVideoPlayer.play();
            modalPlayToggle.textContent = "Pause";
        } else {
            modalVideoPlayer.pause();
            modalPlayToggle.textContent = "Play";
        }
    });
}

// Sign In Modal Logic
const signInBtn = document.getElementById('signInBtn');
const signinModal = document.getElementById('signinModal');
const closeSigninBtn = document.getElementById('closeSigninBtn');
const modalSignupTrigger = document.getElementById('modalSignupTrigger');

if (signInBtn && signinModal) {
    signInBtn.addEventListener('click', () => {
        signinModal.classList.add('active');
    });
}

function closeSigninModal() {
    if (signinModal) {
        signinModal.classList.remove('active');
    }
}

if (closeSigninBtn) {
    closeSigninBtn.addEventListener('click', closeSigninModal);
}

if (modalSignupTrigger) {
    modalSignupTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        closeSigninModal();
        alert("Registration is handled via the root landing page form! Returning to landing page.");
    });
}

// Form Handlers
function handleLoginSubmit(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    alert(`Mock Login Successful for: ${email}`);
    closeSigninModal();
    document.getElementById('loginForm').reset();
}

function handleStartEmail(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const input = form.querySelector('input[type="email"]');
    alert(`Welcome! Email registered: ${input.value}. Launching Membership setup...`);
    form.reset();
}

// Keyboard Accessibility: Close player modal on ESC press
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeVideoModal();
        closeSigninModal();
    }
});
