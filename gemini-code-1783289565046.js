/**
 * STYLE.JS 
 * Tailored for Yash Enterprises Landing Page Layout Enhancements
 * Handles layout-driven states, transitions, and style updates dynamically.
 */

document.addEventListener('DOMContentLoaded', () => {
    initScrollProgress();
    initNavbarStyler();
    initElementReveal();
    initInteractiveSwatches();
});

/**
 * 1. DYNAMIC TOP SCROLL PROGRESS BAR
 * Inject and track a reading progress accent line at the top of the viewport
 */
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.position = 'fixed';
    progressBar.style.top = '0';
    progressBar.style.left = '0';
    progressBar.style.height = '4px';
    progressBar.style.backgroundColor = 'var(--primary, #0b5ed7)';
    progressBar.style.width = '0%';
    progressBar.style.zIndex = '9999';
    progressBar.style.transition = 'width 0.1s ease';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

/**
 * 2. STICKY NAVBAR STYLE MODIFIER
 * Compacts the navbar styling and changes transparency thresholds upon scroll
 */
function initNavbarStyler() {
    const header = document.getElementById('siteHeader'); // Targets index.html element
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.style.padding = '8px 0';
            header.style.backdropFilter = 'blur(10px)';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)'; // Deepens base style.css rule[cite: 2]
        } else {
            header.style.padding = '';
            header.style.backdropFilter = 'none';
            header.style.backgroundColor = '#fff'; // Reverts to clean layout background[cite: 2]
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,.08)'; // Restores default CSS definition[cite: 2]
        }
    });
}

/**
 * 3. INTERACTIVE SCROLL REVEAL (Intersection Observer)
 * Gracefully reveals structural frames tagged with the ".reveal" utility token
 */
function initElementReveal() {
    const components = document.querySelectorAll('.reveal'); // Selects layout blocks[cite: 1]
    
    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active'); // Toggles look to view opacity[cite: 2]
                revealObserver.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    components.forEach(comp => revealObserver.observe(comp));
}

/**
 * 4. INTERACTIVE SWATCH CARD PARALLAX HOVER
 * Adds a micro-interaction layout tilt style to hero graphic swatches
 */
function initInteractiveSwatches() {
    const swatches = document.querySelectorAll('.swatch-card, .product-card'); // Focuses card blocks[cite: 1]

    swatches.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - (rect.width / 2);
            const y = e.clientY - rect.top - (rect.height / 2);
            
            // Limit absolute rotation styles
            const tiltX = (y / (rect.height / 2)) * -6;
            const tiltY = (x / (rect.width / 2)) * 6;

            card.style.transform = `matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
            card.style.zIndex = '10';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = ''; // Smoothly matches original style.css rules[cite: 2]
            card.style.zIndex = '';
        });
    });
}