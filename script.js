document.addEventListener('DOMContentLoaded', function () {
    const y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();

    const btn = document.getElementById('theme-toggle');
    const root = document.documentElement;
    const saved = localStorage.getItem('hp-theme');
    if (saved === 'dark') {
        root.classList.add('dark');
        if (btn) btn.setAttribute('aria-pressed', 'true');
    }

    if (btn) {
        btn.addEventListener('click', function () {
            const isDark = root.classList.toggle('dark');
            localStorage.setItem('hp-theme', isDark ? 'dark' : 'light');
            btn.setAttribute('aria-pressed', String(isDark));
        });
    }
});