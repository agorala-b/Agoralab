/* gallery.js — lightbox for the Pics page (click, Esc to close, focus returns to the thumbnail) */
document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.gallery-item');
    const box = document.getElementById('agil-lightbox');
    const img = document.getElementById('agil-lightbox-img');
    const closeBtn = document.getElementById('agil-lightbox-close');
    if (!box) return;
    let opener = null;

    const open = (el) => {
        opener = el;
        img.src = el.dataset.full;
        box.classList.add('is-open');
        closeBtn.focus();
    };
    const close = () => {
        box.classList.remove('is-open');
        img.src = '';
        if (opener) opener.focus();
    };
    items.forEach(el => el.addEventListener('click', () => open(el)));
    closeBtn.addEventListener('click', close);
    box.addEventListener('click', e => { if (e.target === box) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && box.classList.contains('is-open')) close(); });
});
