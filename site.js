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

        // Narrow screens: the nav links scroll sideways. Show an arrow on each side that has hidden
        // links (tapping it scrolls the row), and keep the highlighted link in view.
        var row = document.querySelector('.nav-links');
        var rowWrap = row && row.closest('.nav-scroll');
        var scrollBehavior = reduceMotion ? 'auto' : 'smooth';
        function updateRowEdges() {
            var max = row.scrollWidth - row.clientWidth;
            rowWrap.classList.toggle('can-left', row.scrollLeft > 2);
            rowWrap.classList.toggle('can-right', row.scrollLeft < max - 2);
        }
        function revealInRow(link) {
            if (!rowWrap || row.scrollWidth <= row.clientWidth) return;
            var edge = 40; // width of an arrow, so the link isn't hidden underneath one
            var left = link.offsetLeft, right = left + link.offsetWidth, target = null;
            if (left - edge < row.scrollLeft) target = left - edge;
            else if (right + edge > row.scrollLeft + row.clientWidth) target = right + edge - row.clientWidth;
            if (target !== null) row.scrollTo({ left: Math.max(0, target), behavior: scrollBehavior });
        }
        if (rowWrap) {
            row.addEventListener('scroll', updateRowEdges, { passive: true });
            window.addEventListener('resize', updateRowEdges);
            rowWrap.querySelectorAll('.nav-more').forEach(function (button) {
                button.addEventListener('click', function () {
                    var direction = button.classList.contains('nav-more-left') ? -1 : 1;
                    row.scrollBy({ left: direction * row.clientWidth * 0.6, behavior: scrollBehavior });
                });
            });
            updateRowEdges();
            // Link widths change once the web font loads
            if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateRowEdges);
        }

        // Highlight the nav link for the part of the page being read: the last section heading
        // (or the resume box) that has scrolled above 35% of the screen. At the very bottom of the
        // page, the last one (Contact) wins. Targets are sorted by their position on the page,
        // because the menu order (Skills before Resume) differs from the page order.
        var marks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a')).map(function (a) {
            var target = document.getElementById(a.getAttribute('href').slice(1));
            return { link: a, el: target && (target.querySelector('h2') || target) };
        }).filter(function (m) { return m.el; }).sort(function (a, b) {
            return a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
        });
        var ticking = false, lastActive = null;
        function renderActive() {
            ticking = false;
            var line = window.innerHeight * 0.35;
            var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
            var active = null;
            marks.forEach(function (m) { if (m.el.getBoundingClientRect().top <= line) active = m; });
            if (atBottom && marks.length) active = marks[marks.length - 1];
            marks.forEach(function (m) {
                var on = m === active;
                m.link.classList.toggle('active', on);
                if (on) m.link.setAttribute('aria-current', 'location'); else m.link.removeAttribute('aria-current');
            });
            if (active !== lastActive) {
                if (active) revealInRow(active.link);
                else if (rowWrap) row.scrollTo({ left: 0, behavior: scrollBehavior }); // back at the top
            }
            lastActive = active;
        }
        window.addEventListener('scroll', function () {
            if (!ticking) { ticking = true; window.requestAnimationFrame(renderActive); }
        }, { passive: true });
        window.addEventListener('resize', renderActive);
        renderActive();

        // Address is assembled at runtime so it isn't present in the raw HTML for scrapers.
        var address = ['contact', 'kerxiangteh.com'].join('@');
        document.querySelectorAll('.email-link').forEach(function (link) {
            link.href = 'mailto:' + address;
            if (link.hasAttribute('data-show-address')) link.textContent = address;
        });
    });
})();
