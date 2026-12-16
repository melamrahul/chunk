(function () {
    'use strict';

    function init() {
        var button = document.querySelector('.ssy-fb-fab');

        if (!button) {
            button = document.createElement('button');
            button.type = 'button';
            button.className = 'ssy-fb-fab ssy-fb-open';
            button.setAttribute('data-fb-origin', 'button');
            button.setAttribute('aria-haspopup', 'dialog');
            button.setAttribute('aria-label', 'Feedback');

            button.innerHTML =
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<path d="M20.5 11.6a8.1 8.1 0 0 1-11.9 7.2L3.5 20.5l1.7-4.9A8.1 8.1 0 1 1 20.5 11.6z"></path>' +
                '<path d="M8.6 10.6h6.8M8.6 13.8h4.2"></path>' +
                '</svg><span class="ssy-fb-fab__t">Feedback</span>';

            document.body.appendChild(button);
        }

        /* Let biscuit.js create and animate its own puppy */
        var oldDog = button.querySelector('svg.bq-pup');
        if (oldDog) oldDog.remove();

        if (!button.dataset.feedbackBound) {
            button.dataset.feedbackBound = 'true';

            button.addEventListener('click', function () {
                if (window.SSYFB && typeof window.SSYFB.open === 'function') {
                    window.SSYFB.open({}, button);
                } else {
                    console.error('RUVS Feedback: feedback.js is not ready.');
                }
            });
        }

        document.dispatchEvent(new CustomEvent('ssyfb:host'));
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();
