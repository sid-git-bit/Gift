// Login functionality
document.addEventListener('DOMContentLoaded', function() {
    const loginOverlay = document.getElementById('login-overlay');
    const loginForm = document.getElementById('login-form');
    const loginError = document.getElementById('login-error');
    const bgMusic = document.getElementById('bg-music');

    // Check if user is already logged in
    if (localStorage.getItem('birthdayLogin') === 'true') {
        loginOverlay.classList.add('hidden');
        if (bgMusic) {
            bgMusic.currentTime = 0;
            bgMusic.play().catch((err) => {
                console.warn('Music playback blocked or file not found:', err);
            });
        }
        return;
    }

    // Handle login form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        // Check credentials
        if (username === 'Eshu' && password === 'I Love You') {
            // Successful login
            localStorage.setItem('birthdayLogin', 'true');
            loginOverlay.classList.add('hidden');

            // Start background music after login
            if (bgMusic) {
                bgMusic.currentTime = 0;
                bgMusic.play().catch((err) => {
                    console.warn('Music playback blocked or file not found:', err);
                    loginError.textContent = '🎵 Music could not play automatically; click the music icon to start.';
                });
            }

            // Add a romantic entrance animation
            setTimeout(() => {
                document.body.style.opacity = '0';
                document.body.style.transition = 'opacity 0.5s ease';
                setTimeout(() => {
                    document.body.style.opacity = '1';
                }, 100);
            }, 500);
        } else {
            // Failed login
            loginError.textContent = '❌ Invalid credentials. Please try again with love 💕';
            loginError.style.animation = 'shake 0.5s ease';
            setTimeout(() => {
                loginError.style.animation = '';
            }, 500);
        }
    });

    // Logout functionality
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('birthdayLogin');
            location.reload();
        });
    }

    // Music toggle button
    const musicBtn = document.getElementById('music-btn');
    if (musicBtn && bgMusic) {
        musicBtn.addEventListener('click', function() {
            if (bgMusic.paused) {
                bgMusic.play().then(() => {
                    musicBtn.textContent = 'Pause Music';
                }).catch((err) => {
                    console.warn('Music playback failed:', err);
                    alert('Unable to play music automatically. Please click allow in browser controls.');
                });
            } else {
                bgMusic.pause();
                musicBtn.textContent = 'Play Music';
            }
        });
    } else if (musicBtn && !bgMusic) {
        musicBtn.textContent = 'Music NOT available';
        musicBtn.disabled = true;
        musicBtn.style.cursor = 'not-allowed';
    }
});

// Navigation scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for navigation links (only anchors)
document.querySelectorAll('.nav-link').forEach(link => {
    if (link.tagName.toLowerCase() !== 'a') return;
    link.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (!targetId || !targetId.startsWith('#')) return;

        const targetSection = document.querySelector(targetId);
        if (!targetSection) return;

        e.preventDefault();
        const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar

        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    });
});

// Reveal secret message with animation
const revealBtn = document.getElementById('reveal-btn');
const secretMessage = document.getElementById('secret-message');
if (revealBtn && secretMessage) {
    revealBtn.addEventListener('click', function() {
        if (secretMessage.classList.contains('hidden')) {
            secretMessage.classList.remove('hidden');
            this.textContent = '💕 Close Message 💕';
            // Scroll to message
            setTimeout(() => {
                secretMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);
        } else {
            secretMessage.classList.add('hidden');
            this.textContent = '✨ Tap for My Secret Message ✨';
        }
    });
}

// Add flip effect to photo cards
const photoCards = document.querySelectorAll('.photo-card');
photoCards.forEach(card => {
    card.addEventListener('click', function() {
        this.classList.toggle('flipped');
    });
});

// Arrange photos by aspect ratio
function arrangePhotosByRatio() {
    const gallery = document.getElementById('photo-gallery');
    const cards = Array.from(gallery.querySelectorAll('.photo-card'));

    // Load images and calculate aspect ratios
    const cardWithRatios = cards.map(card => {
        const img = card.querySelector('img');
        return new Promise(resolve => {
            const tempImg = new Image();
            tempImg.onload = function() {
                const ratio = this.width / this.height;
                resolve({ card, ratio });
            };
            tempImg.src = img.src;
        });
    });

    // Sort by aspect ratio and reorder in DOM
    Promise.all(cardWithRatios).then(items => {
        items.sort((a, b) => a.ratio - b.ratio);
        items.forEach(item => {
            gallery.appendChild(item.card);
        });
    });
}

// Run arrangement when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', arrangePhotosByRatio);
} else {
    arrangePhotosByRatio();
}