/**
 * Episode pages: the minimizable notes disclaimer.
 *
 * One saved state for the whole site, in localStorage 'bema-disclaimer'
 * ('collapsed' when minimized; removed when expanded). The episode layout's
 * head script sets html[data-disclaimer="collapsed"] from it before first
 * paint, so a minimized disclaimer never flashes open; this script runs the
 * toggle, saves the choice, and follows changes made in other tabs.
 * Included in the site data export/import (assets/js/site-data.js).
 * Analytics: disclaimer_minimize / disclaimer_expand.
 */
(function() {
    'use strict';

    const KEY = 'bema-disclaimer';
    const root = document.documentElement;

    function storage() {
        try {
            return window.localStorage;
        } catch (e) {
            return null;
        }
    }

    function isCollapsed() {
        return root.getAttribute('data-disclaimer') === 'collapsed';
    }

    function init() {
        const box = document.querySelector('[data-disclaimer]');
        if (!box) return;
        const toggle = box.querySelector('[data-disclaimer-toggle]');
        const action = box.querySelector('[data-disclaimer-action]');
        if (!toggle) return;

        function render() {
            const collapsed = isCollapsed();
            toggle.setAttribute('aria-expanded', String(!collapsed));
            if (action) action.textContent = collapsed ? 'Show the full disclaimer' : 'Minimize the disclaimer';
        }

        function apply(collapsed) {
            if (collapsed) root.setAttribute('data-disclaimer', 'collapsed');
            else root.removeAttribute('data-disclaimer');
            render();
        }

        toggle.hidden = false;
        render();

        toggle.addEventListener('click', function() {
            const collapse = !isCollapsed();
            apply(collapse);
            const store = storage();
            try {
                if (store) {
                    if (collapse) store.setItem(KEY, 'collapsed');
                    else store.removeItem(KEY);
                }
            } catch (e) {
                // Not saved (private mode or full storage); the page still toggles
            }
            if (window.BEMAAnalytics) window.BEMAAnalytics.track(collapse ? 'disclaimer_minimize' : 'disclaimer_expand', {});
        });

        // Minimized or expanded in another tab, or set by a site data import
        window.addEventListener('storage', function(e) {
            if (e.key === KEY || e.key === null) {
                const store = storage();
                let saved = null;
                try { saved = store && store.getItem(KEY); } catch (err) { saved = null; }
                apply(saved === 'collapsed');
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
