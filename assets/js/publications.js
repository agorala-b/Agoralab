/* publications.js — filter by type (All / Journal / Conference / Chapter), hides empty years, updates counts */
document.addEventListener('DOMContentLoaded', () => {
    const chips = document.querySelectorAll('.chip[data-filter]');
    const pubs = document.querySelectorAll('.pub');
    const blocks = document.querySelectorAll('.year-block');
    const empty = document.getElementById('pub-empty');
    if (!chips.length) return;

    // totals on chips
    chips.forEach(c => {
        const f = c.dataset.filter;
        const n = f === 'all' ? pubs.length : document.querySelectorAll('.pub[data-type="' + f + '"]').length;
        c.querySelector('span').textContent = n;
    });

    function apply(f) {
        pubs.forEach(p => { p.hidden = !(f === 'all' || p.dataset.type === f); });
        let any = false;
        blocks.forEach(b => {
            const n = b.querySelectorAll('.pub:not([hidden])').length;
            b.hidden = n === 0;
            const c = b.querySelector('.year-count b'); if (c) c.textContent = n;
            if (n) any = true;
        });
        if (empty) empty.hidden = any;
        chips.forEach(c => {
            const on = c.dataset.filter === f;
            c.classList.toggle('is-active', on);
            c.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
    }
    chips.forEach(c => c.addEventListener('click', () => apply(c.dataset.filter)));
    apply('all');
});
