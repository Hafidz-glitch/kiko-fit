/* ============================================================
   KikoFit - Disable Zoom (All Devices)
   Mencegah pembesaran/zoom tampilan di HP, tablet, dan laptop
   agar layout tetap terkontrol dan konsisten di semua device.
   ============================================================ */
(function () {
  // 1) Blokir gesture pinch-zoom di Safari / iOS (gesturestart, gesturechange)
  document.addEventListener('gesturestart', function (e) { e.preventDefault(); });
  document.addEventListener('gesturechange', function (e) { e.preventDefault(); });
  document.addEventListener('gestureend', function (e) { e.preventDefault(); });

  // 2) Blokir zoom dengan Ctrl/Cmd + scroll wheel (trackpad/mouse di laptop & desktop)
  document.addEventListener('wheel', function (e) {
    if (e.ctrlKey) e.preventDefault();
  }, { passive: false });

  // 3) Blokir zoom dengan keyboard shortcut Ctrl/Cmd + (+ / - / = / 0)
  document.addEventListener('keydown', function (e) {
    const zoomKeys = ['+', '-', '=', '_', '0'];
    if ((e.ctrlKey || e.metaKey) && zoomKeys.includes(e.key)) {
      e.preventDefault();
    }
  });

  // 4) Blokir double-tap zoom di mobile (tambahan selain CSS touch-action)
  let lastTouchEnd = 0;
  document.addEventListener('touchend', function (e) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) e.preventDefault();
    lastTouchEnd = now;
  }, false);

  // 5) Blokir multi-touch (2 jari) yang bisa memicu pinch-zoom di sebagian browser mobile
  document.addEventListener('touchstart', function (e) {
    if (e.touches.length > 1) e.preventDefault();
  }, { passive: false });
})();