// Shared site helpers: partials + small utilities. Depends on data/site.js being loaded.
(function () {
  const site = (window.GL_DATA && window.GL_DATA.site) || {};
  const page = document.body.dataset.page || '';

  const icon = (id, cls) => `<svg class="${cls || 'w-4 h-4'}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  window.GL = window.GL || {};
  GL.icon = icon;

  // ----- Format helpers
  GL.fmtRupiahShort = (n) => {
    if (!Number.isFinite(n)) return '';
    if (n >= 1e9) return 'Rp ' + (n / 1e9).toFixed(n % 1e9 === 0 ? 0 : 1).replace('.', ',') + ' M';
    if (n >= 1e6) return 'Rp ' + Math.round(n / 1e6) + ' jt';
    return 'Rp ' + n.toLocaleString('id-ID');
  };

  GL.getParam = (key, fallback = '') => new URLSearchParams(location.search).get(key) || fallback;

  GL.attachImgFallback = (root = document) => {
    root.querySelectorAll('img[data-fallback]').forEach((img) => {
      if (img._glBound) return;
      img._glBound = true;
      img.addEventListener('error', () => {
        const fb = img.getAttribute('data-fallback');
        if (fb && img.src !== fb) img.src = fb;
      });
      img.addEventListener('load', () => img.classList.add('loaded'));
    });
  };

  // ----- Header (logo, top nav, action buttons, sub-nav region strip)
  function header() {
    const navLinks = [
      { href: 'projects.html', label: 'Proyek Baru',   key: 'projects' },
      { href: 'listings.html?status=dijual', label: 'Dijual',  key: 'dijual' },
      { href: 'listings.html?status=disewa', label: 'Disewa',  key: 'disewa' },
      { href: 'titip.html',    label: 'Titip Properti', key: 'titip' }
    ];

    const navHtml = navLinks.map((l) => {
      const active = page === l.key ? ' aria-current="page"' : '';
      const extra = l.offBrief ? ' off-brief off-brief-inline' : '';
      return `<a href="${l.href}" class="nav-link underline-grow${extra}"${active}>${l.label}</a>`;
    }).join('');

    const regionHtml = (site.regions || []).map((r) =>
      `<a class="underline-grow shrink-0" href="listings.html?region=${r.slug}">${r.label}</a>`
    ).join('<span class="w-px h-4 shrink-0" style="background:var(--rule)"></span>'.replace(/.*/, ''));

    const regionPlain = (site.regions || []).map((r) =>
      `<a class="underline-grow shrink-0" href="listings.html?region=${r.slug}">${r.label}</a>`
    ).join('');

    return `
<header class="bg-[color:var(--cream)] border-b hair">
  <div class="max-w-[1400px] mx-auto px-5 md:px-8 h-[72px] flex items-center justify-between">
    <a href="index.html" class="flex items-center gap-2" aria-label="Greenland Property beranda">
      <img src="assets/images/green-land-10-1536x635-removebg-preview-300x124.png" alt="Greenland Property" style="height:44px;width:auto;"/>
    </a>
    <nav class="hidden md:flex items-center gap-7 text-[14px]" aria-label="Menu utama">
      ${navHtml}
    </nav>
    <div class="flex items-center gap-3">
      <a href="#" class="hidden sm:inline-flex btn-ghost text-[13px]">Login</a>
      <a href="#" class="btn-solid text-[13px]">Daftar</a>
    </div>
  </div>
  <div class="max-w-[1400px] mx-auto px-5 md:px-8 h-[44px] flex items-center justify-between border-t hair text-[12.5px]">
    <div class="flex items-center gap-6 overflow-x-auto scrollx">
      <span class="tag text-sage shrink-0">Wilayah</span>
      ${regionPlain}
    </div>
    <div class="hidden md:flex items-center gap-3 shrink-0">
      <a href="https://wa.me/${site.whatsapp || ''}" target="_blank" rel="noopener" class="flex items-center gap-2 text-[13px] whatsapp" style="text-decoration:none">
        ${icon('wa','w-4 h-4')} WhatsApp
      </a>
    </div>
  </div>
</header>
<div id="gl-drawer" class="drawer" aria-hidden="true">
  <div class="drawer-panel">
    <div class="flex items-center justify-between">
      <div class="font-display text-[22px]">Menu</div>
      <button id="gl-drawer-close" class="btn-ghost" style="padding:.45rem" aria-label="Tutup menu">${icon('x','w-5 h-5')}</button>
    </div>
    <div class="flex flex-col">
      ${navLinks.map((l) => `<a href="${l.href}" class="underline-grow">${l.label}</a>`).join('')}
      <a href="#" class="underline-grow">Login</a>
      <a href="#" class="underline-grow">Daftar</a>
    </div>
    <div class="mt-auto text-[12px] text-sage font-mono">${site.hotline || ''}</div>
  </div>
</div>`;
  }

  // ----- Footer
  function footer() {
    const office = site.office || { lines: [], license: '' };
    return `
<footer class="mt-10 border-t hair bg-ink">
  <div class="max-w-[1400px] mx-auto px-5 md:px-8 py-16 grid md:grid-cols-12 gap-10" style="color:var(--cream)">
    <div class="md:col-span-4">
      <div class="font-display text-[40px] leading-[1.05]">Tempat bertemunya<br/><em class="text-brass">rumah &amp; ceritanya.</em></div>
      <p class="mt-6 text-[14px] opacity-80 max-w-sm">${site.name || 'Greenland Property'} adalah pintu masuk ke pasar primer &amp; sekunder Jabodetabek — kurasi ketat, data transparan, pendamping yang bisa dipercaya.</p>
    </div>
    <div class="md:col-span-2">
      <div class="tag opacity-60 mb-4">Jelajah</div>
      <ul class="space-y-2 text-[13.5px]">
        <li><a class="underline-grow" href="projects.html">Proyek Baru</a></li>
        <li><a class="underline-grow" href="listings.html?status=dijual">Dijual</a></li>
        <li><a class="underline-grow" href="listings.html?status=disewa">Disewa</a></li>
        <li><a class="underline-grow" href="titip.html">Titip Properti</a></li>
      </ul>
    </div>
    <div class="md:col-span-2">
      <div class="tag opacity-60 mb-4">Wilayah</div>
      <ul class="space-y-2 text-[13.5px]">
        <li><a class="underline-grow" href="listings.html?region=jakarta-barat">Jakarta</a></li>
        <li><a class="underline-grow" href="listings.html?region=tangerang">Tangerang</a></li>
        <li><a class="underline-grow" href="listings.html?region=bekasi">Bekasi</a></li>
        <li><a class="underline-grow" href="listings.html?region=bogor">Bogor</a></li>
      </ul>
    </div>
    <div class="md:col-span-4">
      <div class="tag opacity-60 mb-4">Kantor</div>
      <p class="text-[13.5px] opacity-80 leading-relaxed">${office.lines.join('<br>')}</p>
      <div class="mt-5 font-mono text-[12.5px] opacity-80">${office.license || ''}</div>
    </div>
  </div>
  <div style="border-top:1px solid rgba(244,239,230,.1)">
    <div class="max-w-[1400px] mx-auto px-5 md:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-[12px]" style="color:rgba(244,239,230,.7)">
      <div>© 2011–${new Date().getFullYear()} Greenland Property — Semua hak dilindungi.</div>
      <div class="flex items-center gap-5">
        <a class="underline-grow" href="#">Kebijakan Privasi</a>
        <a class="underline-grow" href="#">Syarat Layanan</a>
        <a class="underline-grow" href="#">Disclaimer</a>
      </div>
    </div>
  </div>
</footer>`;
  }

  function mount() {
    const hSlot = document.getElementById('gl-header');
    if (hSlot) hSlot.outerHTML = header();
    const fSlot = document.getElementById('gl-footer');
    if (fSlot) fSlot.outerHTML = footer();

    const drawer = document.getElementById('gl-drawer');
    const close  = document.getElementById('gl-drawer-close');
    if (drawer && close) {
      close.addEventListener('click', () => { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); });
      drawer.addEventListener('click', (e) => { if (e.target === drawer) close.click(); });
    }

    var waBtn = document.createElement('a');
    waBtn.href = 'https://wa.me/' + (GL_DATA.site.whatsapp || '');
    waBtn.target = '_blank';
    waBtn.rel = 'noopener';
    waBtn.setAttribute('aria-label', 'Chat WhatsApp');
    waBtn.className = 'floating-wa';
    waBtn.innerHTML = '<img src="assets/images/WhatsApp-Logo.wine.png" alt="WhatsApp"/>';
    document.body.appendChild(waBtn);

    GL.attachImgFallback();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }

  GL.mountPartials = mount;
})();
