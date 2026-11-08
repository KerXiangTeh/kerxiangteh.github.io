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
        var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        toggle.addEventListener('click', function () {
            var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
            function commit() {
                applyTheme(next);
                try { localStorage.setItem('theme', next); } catch (e) { /* not saved, still switches */ }
                renderToggle();
            }
            if (document.startViewTransition && !reduceMotion) {
                // Grow the new theme out of the toggle button (see theme-reveal in styles.css)
                var r = toggle.getBoundingClientRect();
                root.style.setProperty('--vt-x', Math.round(r.left + r.width / 2) + 'px');
                root.style.setProperty('--vt-y', Math.round(r.top + r.height / 2) + 'px');
                document.startViewTransition(commit);
            } else {
                commit();
            }
        });
        renderToggle();

        // One-shot effects when the pipeline, the guardrails rail and (on narrow screens) the review
        // panel scroll into view. The content is visible without them; this only adds the effect.
        var animated = document.querySelectorAll('[data-animate]');
        if (!reduceMotion && 'IntersectionObserver' in window) {
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                });
            }, { threshold: 0.35 });
            animated.forEach(function (el) { observer.observe(el); });
        } else {
            // Can't watch scrolling: mark everything as in view so nothing waits on it
            animated.forEach(function (el) { el.classList.add('in-view'); });
        }

        // Address is assembled at runtime so it isn't present in the raw HTML for scrapers.
        var address = ['contact', 'kerxiangteh.com'].join('@');
        document.querySelectorAll('.email-link').forEach(function (link) {
            link.href = 'mailto:' + address;
            if (link.hasAttribute('data-show-address')) link.textContent = address;
        });
    });
})();
