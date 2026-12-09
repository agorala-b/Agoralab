/* pagination.js — client-side paging for Recent News (10 per page) */
document.addEventListener('DOMContentLoaded', () => {
    const perPage = 10;
    const items = document.querySelectorAll('.news-item');
    const pager = document.getElementById('news-pagination');
    if (!items.length || !pager) return;
    const pages = Math.ceil(items.length / perPage);

    function show(p) {
        items.forEach((el, idx) => { el.hidden = !(idx >= (p - 1) * perPage && idx < p * perPage); });
        pager.querySelectorAll('button').forEach((b, idx) => {
            b.classList.toggle('is-active', idx === p - 1);
            b.setAttribute('aria-current', idx === p - 1 ? 'page' : 'false');
        });
    }
    if (pages > 1) {
        for (let p = 1; p <= pages; p++) {
            const b = document.createElement('button');
            b.type = 'button'; b.textContent = p; b.setAttribute('aria-label', 'Page ' + p);
            b.addEventListener('click', () => show(p));
            pager.appendChild(b);
        }
    }
    show(1);
});
