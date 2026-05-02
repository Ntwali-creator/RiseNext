// ============================================
// RISE NEXT MENTORSHIP - MAIN JAVASCRIPT
// ============================================

// ---------- MOBILE MENU TOGGLE ----------
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.getElementById('mobileMenu');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking a link
    const allLinks = document.querySelectorAll('.nav-links a');
    allLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });
});

// ---------- FORM SUBMISSIONS ----------
// Apply Form
const applyForm = document.getElementById('mainApplyForm');
if (applyForm) {
    applyForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('fullName')?.value || '';
        alert(`Thank you ${name}! Your application has been submitted. We will contact you within 5-7 business days.`);
        applyForm.reset();
    });
}

// Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });
}

// ---------- GALLERY FILTERS ----------
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ---------- LIGHTBOX FUNCTIONS ----------
function openLightbox(imageSrc, caption) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    
    if (lightbox && lightboxImage) {
        lightbox.style.display = 'block';
        lightboxImage.src = imageSrc;
        if (lightboxCaption && caption) {
            lightboxCaption.innerHTML = caption;
        }
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.style.display = 'none';
    }
}

// Add click handlers to gallery items
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        const caption = this.querySelector('.gallery-overlay h4')?.innerText || '';
        const location = this.querySelector('.gallery-overlay p')?.innerText || '';
        const fullCaption = caption + (location ? ' - ' + location : '');
        if (img) {
            openLightbox(img.src, fullCaption);
        }
    });
});

// ---------- VIDEO MODAL FUNCTIONS ----------
function playVideo(videoSrc) {
    const modal = document.getElementById('videoModal');
    const videoFrame = document.getElementById('videoFrame');
    
    if (modal && videoFrame) {
        modal.style.display = 'block';
        videoFrame.src = videoSrc;
    }
}

function closeVideo() {
    const modal = document.getElementById('videoModal');
    const videoFrame = document.getElementById('videoFrame');
    
    if (modal && videoFrame) {
        modal.style.display = 'none';
        videoFrame.src = '';
    }
}

// ---------- CLOSE MODALS ON ESCAPE/CLICK OUTSIDE ----------
document.addEventListener('click', function(e) {
    const lightbox = document.getElementById('lightbox');
    if (e.target === lightbox) {
        closeLightbox();
    }
    
    const videoModal = document.getElementById('videoModal');
    if (e.target === videoModal) {
        closeVideo();
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeLightbox();
        closeVideo();
    }
});

// ---------- ACTIVE NAV LINK ----------
const currentLocation = window.location.pathname;
const navItems = document.querySelectorAll('.nav-links a');
navItems.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentLocation.split('/').pop() || 
        (currentLocation === '/' || currentLocation === '/index.html') && href === 'index.html') {
        link.style.color = '#ffd700';
    }
});

// ---------- SMOOTH SCROLL ----------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId && targetId !== '#') {
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});