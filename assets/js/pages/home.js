(function () {
  const { site, developers, projects, listings, spotlight } = window.GL_DATA;
  const icon = GL.icon;

  // Developer logo grid
  GL.renderInto('#home-developer-grid', developers.map(GL.developerTile).join(''));

  // Proyek Baru: first 3 on home
  GL.renderInto('#home-projects', projects.slice(0, 3).map(GL.projectCard).join(''));

  // Featured listings: first 8 on home
  GL.renderInto('#home-listings', listings.slice(0, 8).map((l) => GL.listingCard(l)).join(''));

  // Hero search submit + segment-tab toggle
  const form = document.getElementById('home-search');
  const tabs = document.querySelectorAll('#home-filters .tab');
  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabs.forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      if (form) form.dataset.status = btn.dataset.status || '';
    });
  });
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const params = new URLSearchParams();
      for (const [k, v] of fd.entries()) if (v) params.set(k, v);
      const status = form.dataset.status;
      if (status) params.set('status', status);
      location.href = `listings.html?${params.toString()}`;
    });
  }

  // Populer search chips
  const pop = document.getElementById('home-popular');
  if (pop && site.popularSearches) {
    pop.innerHTML = site.popularSearches.map((q) =>
      `<button class="pill" type="button" onclick="location.href='listings.html?q=${encodeURIComponent(q)}'">${q}</button>`
    ).join('');
  }

  // Marquee strip
  const marquee = document.getElementById('home-marquee');
  if (marquee && site.marquee) {
    marquee.innerHTML = site.marquee.map((m) => `<span class="inline-block px-8">◆ ${m}</span>`).join('');
  }

  // Spotlight assets
  const spot = document.getElementById('home-spotlight-assets');
  if (spot && spotlight?.assets) {
    spot.innerHTML = spotlight.assets.map((a, i) => {
      const cls = i === 0 ? 'btn-solid whatsapp' : 'btn-ghost';
      const style = i === 0 ? '' : 'style="border-color:rgba(244,239,230,.3);color:var(--cream)"';
      return `<a class="${cls} text-[13px]" ${style} href="${a.href}">${icon(a.icon,'w-4 h-4')} ${a.label}</a>`;
    }).join('');
  }

  // Hero slider
  const slider = document.getElementById('hero-slider');
  if (slider) {
    const slides = slider.querySelectorAll('.hero-slide');
    const dots = slider.querySelectorAll('.hero-dot');
    let current = 0;
    let autoplay = Number(slider.dataset.autoplay) || 5000;
    let timer;

    function goTo(index) {
      slides.forEach((s, i) => {
        s.classList.toggle('hidden', i !== index);
        s.style.display = i === index ? 'flex' : 'none';
      });
      dots.forEach((d, i) => {
        d.classList.toggle('active', i === index);
        d.style.background = i === index ? '' : 'rgba(244,239,230,.3)';
      });
      current = index;
    }

    function next() { goTo((current + 1) % slides.length); }
    function prev() { goTo((current - 1 + slides.length) % slides.length); }

    dots.forEach((d) => d.addEventListener('click', () => { goTo(Number(d.dataset.slide)); }));
    document.getElementById('hero-next').addEventListener('click', next);
    document.getElementById('hero-prev').addEventListener('click', prev);

    function startTimer() { timer = setInterval(next, autoplay); }
    function stopTimer() { clearInterval(timer); }
    slider.addEventListener('mouseenter', stopTimer);
    slider.addEventListener('mouseleave', startTimer);

    goTo(0);
    startTimer();
  }

  // Stats block
  const stats = document.getElementById('home-stats');
  if (stats) {
    stats.innerHTML = `
      <div><div class="font-display text-[34px] md:text-[40px]">${site.totalListings.toLocaleString('id-ID')}</div><div class="tag text-sage mt-1">Listing aktif</div></div>
      <div><div class="font-display text-[34px] md:text-[40px]">${site.totalAgents}</div><div class="tag text-sage mt-1">Agen tersertifikasi</div></div>
      <div><div class="font-display text-[34px] md:text-[40px]">${site.yearsEstablished} thn</div><div class="tag text-sage mt-1">Sejak 2011</div></div>
    `;
  }

  GL.attachImgFallback();
})();
