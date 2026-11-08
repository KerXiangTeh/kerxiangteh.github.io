// Loaded in <head> without defer so the theme is set before first paint (no flash).
// Dark is the default; a saved choice wins. Uses the same storage key as the current site,
// so a visitor's choice carries over between the two pages.
(function () {
    var root = document.documentElement;
    var themeColors = { dark: '#0E1012', light: '#EEEFEA' };
    function applyTheme(theme) {
        root.dataset.theme = theme;
        // Match the browser UI (mobile address bar) to the page background
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', themeColors[theme]);
    }
    var saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) { /* storage blocked: keep the default */ }
    applyTheme(saved === 'light' ? 'light' : 'dark');
    root.classList.add('js');

    document.addEventListener('DOMContentLoaded', function () {
        var toggle = document.getElementById('theme-toggle');
        function renderToggle() {
            var isDark = root.dataset.theme === 'dark';
            toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        }
        toggle.addEventListener('click', function () {
            applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
            try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { /* not saved, still switches */ }
            renderToggle();
        });
        renderToggle();

        // Address is assembled at runtime so it isn't present in the raw HTML for scrapers.
        var address = ['contact', 'kerxiangteh.com'].join('@');
        document.querySelectorAll('.email-link').forEach(function (link) {
            link.href = 'mailto:' + address;
            if (link.hasAttribute('data-show-address')) link.textContent = address;
        });
    });
})();
