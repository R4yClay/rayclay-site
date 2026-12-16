'use strict';

if (window.self !== window.top) {
  document.body.classList.add('embedded');
  document.addEventListener('DOMContentLoaded', () => {
    bindSwipe(document, direction => {
      if (document.querySelector('dialog[open]')) return;
      window.parent.postMessage({
        type: 'rayclay:swipe',
        path: location.pathname,
        direction
      }, new URL(location.href).origin);
    });
  });
}
