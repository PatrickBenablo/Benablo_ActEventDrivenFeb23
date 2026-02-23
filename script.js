/* === Kuhaon ang mga elements === */
const loader = document.getElementById('loader');
const bar = document.getElementById('bar');
const banner = document.getElementById('banner');
const lvls = document.querySelectorAll('.lvl'); // tanang level sections

/* === Throttle: dili mag-lag ang scroll/resize events === */
const throttle = (fn, ms) => { let t = 0; return (...a) => { if (Date.now() - t >= ms) { t = Date.now();
            fn(...a); } }; };

/* === Update HUD: ipakita ang screen size ug device === */
const updateHUD = () => {
    const w = window.innerWidth;
    document.getElementById('size').textContent = `${w}×${window.innerHeight}`;
    document.getElementById('dev').textContent = w < 600 ? 'Mobile' : w < 1024 ? 'Tablet' : 'Desktop';
};

/* === LOAD: patyon ang loader kung loaded na ang page === */
window.addEventListener('load', () => {
    setTimeout(() => { loader.classList.add('hidden');
        setTimeout(() => loader.remove(), 700); }, 1400);
    updateHUD();
});

/* === RESIZE: i-update ang HUD kung mag-resize (throttled 200ms) === */
window.addEventListener('resize', throttle(updateHUD, 200));

/* === SCROLL: progress bar + unlock levels + boss banner (throttled 100ms) === */
let shown = false; // tracker para dili mag-repeat ang banner
window.addEventListener('scroll', throttle(() => {

    /* Progress bar — calculate percent ug i-update ang lapad */
    const pct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100;
    bar.style.width = pct + '%';

    /* Unlock sections — kung visible na sa viewport, i-unlock */
    lvls.forEach(s => {
        if (s.classList.contains('locked') && s.getBoundingClientRect().top < window.innerHeight * .8)
            s.classList.replace('locked', 'unlocked');
    });

    /* Boss banner — ipakita sa 70% scroll, itago human 3s */
    if (pct >= 70 && !shown) {
        shown = true;
        banner.classList.add('show');
        setTimeout(() => { banner.classList.remove('show');
            setTimeout(() => shown = false, 1000); }, 3000);
    }

}, 100));