/* ============================================================
   KikoFit — Page Transition Loader
   Efek loading overlay saat berpindah halaman.
   Tambahkan <script src="page-transition.js"></script>
   di semua halaman, sebelum </body>.
   ============================================================ */
(function () {

  /* ── Inject overlay HTML ── */
  const overlay = document.createElement('div');
  overlay.id = 'page-transition-overlay';
  overlay.innerHTML = `
    <div class="pt-logo">
      <div class="pt-logo-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
             stroke-linecap="round" stroke-linejoin="round">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
          <polyline points="17 6 23 6 23 12"/>
        </svg>
      </div>
      <span class="pt-logo-name">KikoFit</span>
    </div>
    <div class="pt-bar-track">
      <div class="pt-bar-fill" id="pt-bar-fill"></div>
    </div>
    <p class="pt-label" id="pt-label">Memuat halaman…</p>
  `;
  document.body.appendChild(overlay);

  /* ── Intercept all internal <a> clicks ── */
  document.addEventListener('click', function (e) {
    const anchor = e.target.closest('a');
    if (!anchor) return;

    const href = anchor.getAttribute('href');
    if (!href) return;

    // Skip: external links, anchors, JS, mailto, tel, new-tab
    if (
      href.startsWith('http') ||
      href.startsWith('#') ||
      href.startsWith('javascript') ||
      href.startsWith('mailto') ||
      href.startsWith('tel') ||
      anchor.target === '_blank'
    ) return;

    e.preventDefault();
    playTransition(href);
  });

  /* ── Play exit animation then navigate ── */
  function playTransition(href) {
    overlay.classList.add('pt-visible');

    const fill = document.getElementById('pt-bar-fill');
    const label = document.getElementById('pt-label');

    const labels = ['Memuat halaman…', 'Menyiapkan konten…', 'Hampir selesai…'];
    let step = 0;

    // Simulate progress
    const steps = [
      { width: '35%',  delay: 80  },
      { width: '65%',  delay: 220 },
      { width: '88%',  delay: 420 },
      { width: '100%', delay: 600 },
    ];

    steps.forEach(s => {
      setTimeout(() => {
        fill.style.width = s.width;
        if (step < labels.length) {
          label.textContent = labels[step++] || labels[labels.length - 1];
        }
      }, s.delay);
    });

    setTimeout(() => {
      window.location.href = href;
    }, 680);
  }

  /* ── On page load: fade-out overlay (entry transition) ── */
  window.addEventListener('pageshow', function () {
    overlay.classList.remove('pt-visible');
  });

  document.addEventListener('DOMContentLoaded', function () {
    // Reset fill bar on new page
    const fill = document.getElementById('pt-bar-fill');
    if (fill) fill.style.width = '0%';
  });

})();