'use strict';

// Vertical scrolling and pinch zoom stay native. Ignore controls with their own drag gestures.
function bindSwipe(surface, onSwipe, { distance = 48, onTouch = () => {} } = {}) {
  let start = null;
  let swiped = false;

  surface.addEventListener('pointerdown', event => {
    swiped = false;
    if (event.pointerType === 'mouse') return;
    if (!event.isPrimary || event.target.closest('input, textarea, select, [contenteditable], [role="slider"]')) {
      start = null;
      onTouch(false);
      return;
    }
    start = { id: event.pointerId, x: event.clientX, y: event.clientY };
    onTouch(true);
  });
  surface.addEventListener('pointercancel', () => {
    start = null;
    onTouch(false);
  });
  surface.addEventListener('pointerup', event => {
    if (start?.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    start = null;
    onTouch(false);
    swiped = Math.abs(dx) >= distance && Math.abs(dx) > Math.abs(dy) * 1.4;
    if (swiped) onSwipe(dx < 0 ? 1 : -1);
  });

  // Some touch browsers also dispatch a click after the swipe.
  surface.addEventListener('click', event => {
    if (swiped && event.detail) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
}
