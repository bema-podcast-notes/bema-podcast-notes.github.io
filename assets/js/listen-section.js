/**
 * Episode pages: the collapsible "Listen to This Episode" section.
 *
 * The header button shows or hides the player, episode details and
 * description (collapsed by default when the page has notes, open when it
 * doesn't; see _layouts/episode_notes.html). The listened control sits in the
 * header beside it, so it stays visible either way. Opening sends a
 * player_open event (assets/js/analytics.js).
 */
(function() {
    'use strict';

    function init() {
        const section = document.querySelector('[data-listen-section]');
        if (!section) return;
        const toggle = section.querySelector('.listen-toggle');
        const body = document.getElementById(toggle && toggle.getAttribute('aria-controls'));
        if (!toggle || !body) return;

        toggle.addEventListener('click', function() {
            const open = toggle.getAttribute('aria-expanded') !== 'true';
            toggle.setAttribute('aria-expanded', String(open));
            body.hidden = !open;
            section.classList.toggle('is-collapsed', !open);
            if (open && window.BEMAAnalytics) window.BEMAAnalytics.track('player_open', {});
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
