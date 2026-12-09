/* home.js — hero photo slider (fade, autoplay, pauses on hover/focus and when reduced motion is on) */
document.addEventListener('DOMContentLoaded', () => {
    const root = document.getElementById('home-slider');
    if (!root) return;
    const slides = root.querySelectorAll('.slide');
    const count = document.getElementById('slider-count');
    if (!slides.length) return;
    const pad = n => String(n).padStart(2, '0');
    let i = 0, timer = null;

    function go(n) {
        slides[i].classList.remove('active');
        i = (n + slides.length) % slides.length;
        slides[i].classList.add('active');
        if (count) count.textContent = pad(i + 1) + ' / ' + pad(slides.length);
    }
    const play = () => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        stop(); timer = setInterval(() => go(i + 1), 5000);
    };
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };

    document.getElementById('carousel-next').addEventListener('click', () => { go(i + 1); play(); });
    document.getElementById('carousel-prev').addEventListener('click', () => { go(i - 1); play(); });
    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', play);
    root.addEventListener('focusin', stop);
    root.addEventListener('focusout', play);
    go(0); play();
});
