// ── Emoji cursor
const emoji = '🌸';
const size = 32;
const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'>
  <text y='${size - 4}' font-size='${size}' font-family='serif'>${emoji}</text>
</svg>`;
const cursorUrl = `data:image/svg+xml,${encodeURIComponent(svg)}`;
document.body.style.cursor = `url("${cursorUrl}") ${size / 2} ${size / 2}, auto`;

// ── Contact form submission
function handleSubmit(e) {
    e.preventDefault();
    const success = document.getElementById('form-success');
    success.style.display = 'block';
    e.target.reset();
    setTimeout(() => { success.style.display = 'none'; }, 5000);
}

// ── Add to cart feedback
document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        const original = this.innerHTML;
        this.innerHTML = '<i class="fas fa-check"></i>';
        this.style.background = '#2ecc71';
        setTimeout(() => {
            this.innerHTML = original;
            this.style.background = '';
        }, 1200);
    });
});

// ── Scroll-reveal: fade sections in as they enter the viewport
const revealEls = document.querySelectorAll(
    '.home-content, .home-visual, .about-img, .about-content, ' +
    '.product-card, .review-card, .contact-info, .contact-form'
);

// Only animate if IntersectionObserver is supported AND page is in a real browser context
const canAnimate = 'IntersectionObserver' in window;

if (canAnimate) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'none';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealEls.forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(3rem)';
        el.style.transition = `opacity .6s ease ${i * 0.07}s, transform .6s ease ${i * 0.07}s`;
        observer.observe(el);
    });

    // Immediately reveal anything already in view on load
    window.addEventListener('load', () => {
        revealEls.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.style.opacity = '1';
                el.style.transform = 'none';
            }
        });
    });

} else {
    // Fallback: just show everything instantly (VS Code preview, older browsers)
    revealEls.forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
    });
}