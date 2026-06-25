/* ============================================================
   KikoFit — Opening Splash Animation
   Animasi intro saat pertama kali masuk ke halaman utama.
   Tambahkan <script src="opening-animation.js"></script>
   hanya di index.html, sebelum </body>.
   Hanya tampil sekali per sesi (pakai sessionStorage).
   ============================================================ */
(function () {

  // Hanya tampil sekali per tab/sesi
  const SEEN_KEY = 'kikofit_opening_seen';
  if (sessionStorage.getItem(SEEN_KEY)) return;
  sessionStorage.setItem(SEEN_KEY, '1');

  /* ── Inject splash HTML ── */
  const splash = document.createElement('div');
  splash.id = 'opening-splash';
  splash.innerHTML = `
    <div class="os-bg-glow os-glow-amber"></div>
    <div class="os-bg-glow os-glow-emerald"></div>

    <div class="os-content">
      <!-- Logo icon animasi masuk -->
      <div class="os-logo-wrap">
        <div class="os-logo-ring"></div>
        <div class="os-logo-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
               stroke-linecap="round" stroke-linejoin="round">
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
            <polyline points="17 6 23 6 23 12"/>
          </svg>
        </div>
      </div>

      <!-- Brand name -->
      <div class="os-brand">
        <span class="os-brand-kiko">Kiko</span><span class="os-brand-fit">Fit</span>
      </div>

      <!-- Tagline -->
      <p class="os-tagline">Bulking Cerdas · Otot Terarah</p>

      <!-- Progress dots -->
      <div class="os-dots">
        <span class="os-dot os-dot-1"></span>
        <span class="os-dot os-dot-2"></span>
        <span class="os-dot os-dot-3"></span>
      </div>
    </div>
  `;
  document.body.appendChild(splash);
  document.body.style.overflow = 'hidden';

  /* ── Auto-dismiss after 2.6 s ── */
  setTimeout(() => {
    splash.classList.add('os-exit');
    document.body.style.overflow = '';
    setTimeout(() => splash.remove(), 700);
  }, 2600);

})();