(function () {
  const { listings, properties, site } = window.GL_DATA;
  const icon = GL.icon;

  const id = GL.getParam('id', 'GL-24211');
  const full = properties[id];
  const card = listings.find((l) => l.id === id);

  if (!full && !card) {
    document.getElementById('detail-root').innerHTML = `
      <section class="max-w-[1400px] mx-auto px-5 md:px-8 py-24 text-center">
        <div class="eyebrow justify-center">Tidak ditemukan</div>
        <h1 class="font-display text-[44px] md:text-[64px] mt-4 leading-[1]">Listing <em class="text-brass">${id}</em> tidak ditemukan.</h1>
        <p class="mt-4 text-[14px] text-sage">Mungkin sudah terjual atau di-archive. Coba kembali ke katalog.</p>
        <a href="listings.html" class="btn-solid text-[13px] mt-8 inline-flex">Kembali ke katalog</a>
      </section>`;
    return;
  }

  // If we only have card (no "full"), fabricate a minimal full object from card data.
  const p = full || buildFallback(card);
  document.title = `${p.title} — Greenland Property`;

  renderBreadcrumb(p);
  renderGallery(p);
  renderBody(p);
  renderSidebar(p);
  GL.attachImgFallback();

  // ---- helpers

  function regionLabel(slug) {
    return ((site.regions || []).find((r) => r.slug === slug) || {}).label || '';
  }

  function buildFallback(c) {
    return {
      id: c.id,
      typeLabel: c.typeLabel,
      statusLabel: c.statusLabel,
      title: c.title,
      area: c.area,
      regionSlug: c.region,
      price: { text: c.priceText, unit: c.priceUnit },
      gallery: [c.image],
      galleryTotal: 1,
      facts: { lt: c.size ? c.size + ' m²' : '—', lb: '—', bed: c.bed || '—', bath: c.bath || '—', car: c.car || '—', facing: c.orientation || '—' },
      headline: '',
      description: ['Informasi lengkap segera tersedia. Hubungi agen kami untuk detail properti ini.'],
      highlights: [],
      details: [
        { label: 'Tipe', value: c.typeLabel },
        { label: 'Sertifikat', value: c.cert || '—' }
      ],
      location: { headline: c.area, coords: '', gmaps: '#', pois: [] },
      video: null,
      mortgage: [],
      agent: { name: 'Advisor Greenland', initials: 'GL', role: 'Senior Advisor', rating: '4.9', reviews: 100, years: '10 thn', whatsapp: site.whatsapp, phone: site.hotline },
      stats: { views: '—', favorited: '—', activeDays: '—' },
      caveats: []
    };
  }

  function renderBreadcrumb(p) {
    const statusHref = `listings.html?status=${(p.statusLabel || '').toLowerCase()}`;
    document.getElementById('detail-breadcrumb').innerHTML = `
      <a href="index.html" class="underline-grow">Home</a> <svg class="w-3 h-3"><use href="#i-chevron-r"/></svg>
      <a href="${statusHref}" class="underline-grow">${p.statusLabel === 'DISEWA' ? 'Disewa' : 'Dijual'}</a>
      <svg class="w-3 h-3"><use href="#i-chevron-r"/></svg>
      <a href="listings.html?region=${p.regionSlug}" class="underline-grow">${regionLabel(p.regionSlug) || ''}</a>
      <svg class="w-3 h-3"><use href="#i-chevron-r"/></svg>
      <span>${p.title}</span>`;
  }

  function renderGallery(p) {
    const imgs = p.gallery || [];
    const total = p.galleryTotal || imgs.length;
    const imgAt = (i, cls) => imgs[i]
      ? `<img class="${cls}" loading="lazy" src="${imgs[i]}" alt="${p.title} foto ${i + 1}"/>`
      : '';

    document.getElementById('detail-gallery').innerHTML = `
      ${imgAt(0, 'col-span-4 md:col-span-2 row-span-2 w-full h-full object-cover')}
      ${imgs[1] ? `<img class="hidden md:block w-full h-full object-cover" loading="lazy" src="${imgs[1]}" alt=""/>` : ''}
      ${imgs[2] ? `<img class="hidden md:block w-full h-full object-cover" loading="lazy" src="${imgs[2]}" alt=""/>` : ''}
      ${imgs[3] ? `<img class="hidden md:block w-full h-full object-cover" loading="lazy" src="${imgs[3]}" alt=""/>` : ''}
      ${imgs[4] ? `
        <div class="hidden md:block relative w-full h-full">
          <img class="w-full h-full object-cover" loading="lazy" src="${imgs[4]}" alt=""/>
          <button class="absolute inset-0 flex flex-col items-center justify-center gap-1" style="background:rgba(23,34,28,.7);color:var(--cream)" aria-label="Lihat semua foto">
            ${icon('grid','w-5 h-5')}
            <span class="text-[13px]">Lihat semua ${total} foto</span>
          </button>
        </div>` : ''}
      <div class="absolute top-3 left-3 md:top-5 md:left-5 flex gap-2">
        <div class="tag px-2 py-1" style="background:var(--cream)">${p.statusLabel}</div>
      </div>`;
  }

  function renderBody(p) {
    document.getElementById('detail-head').innerHTML = `
      <div class="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div class="tag text-sage">${p.typeLabel} · ${p.id}</div>
          <h1 class="font-display text-[40px] md:text-[56px] leading-[0.95] mt-2">${p.title}</h1>
          <div class="mt-2 text-[14px] flex items-center gap-2" style="color:var(--ink-soft)">
            ${icon('pin','w-3.5 h-3.5')} ${p.area}
          </div>
        </div>
        <div class="text-right">
          <div class="tag text-sage">Harga</div>
          <div class="font-display text-[36px] leading-none mt-1">${p.price.text}</div>
          <div class="text-[11px] text-sage font-mono uppercase tracking-[.12em] mt-1">${p.price.unit}</div>
        </div>
      </div>`;

    const f = p.facts || {};
    document.getElementById('detail-facts').innerHTML = `
      <div class="p-4 border-r hair"><div class="tag text-sage">LT</div><div class="font-display text-[22px] mt-1">${f.lt || '—'}</div></div>
      <div class="p-4 border-r hair"><div class="tag text-sage">LB</div><div class="font-display text-[22px] mt-1">${f.lb || '—'}</div></div>
      <div class="p-4 border-r hair"><div class="tag text-sage">Kamar</div><div class="font-display text-[22px] mt-1">${f.bed || '—'}</div></div>
      <div class="p-4 border-r hair"><div class="tag text-sage">KM</div><div class="font-display text-[22px] mt-1">${f.bath || '—'}</div></div>
      <div class="p-4 border-r hair"><div class="tag text-sage">Carport</div><div class="font-display text-[22px] mt-1">${f.car || '—'}</div></div>
      <div class="p-4"><div class="tag text-sage">Hadap</div><div class="font-display text-[22px] mt-1">${f.facing || '—'}</div></div>`;

    // Description: supports *italic* markers for emphasis
    const headline = (p.headline || '').replace(/\*([^*]+)\*/g, '<em class="text-brass">$1</em>');
    const descHtml = (p.description || []).map((par) => `<p>${par}</p>`).join('');
    const highlightsHtml = (p.highlights || []).map((h) =>
      `<div class="flex items-start gap-2 text-[14px]">${icon('check','tick text-brass')}<span>${h}</span></div>`
    ).join('');
    document.getElementById('detail-description').innerHTML = `
      <div class="eyebrow">Deskripsi</div>
      ${headline ? `<div class="font-display text-[26px] md:text-[34px] leading-[1.15] mt-4 max-w-2xl">${headline}</div>` : ''}
      ${descHtml ? `<div class="mt-6 text-[15px] leading-relaxed max-w-2xl space-y-4" style="color:var(--ink-soft)">${descHtml}</div>` : ''}
      ${highlightsHtml ? `<div class="mt-10 grid md:grid-cols-2 gap-3">${highlightsHtml}</div>` : ''}`;

    // Spec grid
    const specs = (p.details || []).map((d) => `<div><dt>${d.label}</dt><dd>${d.value}</dd></div>`).join('');
    document.getElementById('detail-specs').innerHTML = `
      <div class="eyebrow">Detail Properti</div>
      <dl class="mt-6 spec-grid grid grid-cols-2 md:grid-cols-4 gap-y-7 gap-x-6 border-t hair pt-6">${specs}</dl>`;

    // Location
    const poi = (p.location?.pois || []).map((x) =>
      `<li class="flex items-start gap-3 border-b hair pb-2"><span class="text-sage">•</span><span class="flex-1">${x.name}</span><span class="text-sage">${x.distance}</span></li>`
    ).join('');
    document.getElementById('detail-location').innerHTML = `
      <div class="eyebrow">Lokasi &amp; Sekitar</div>
      ${p.location?.headline ? `<h3 class="font-display text-[28px] md:text-[36px] mt-3 max-w-xl leading-tight">${p.location.headline}</h3>` : ''}
      <div class="mt-6 grid md:grid-cols-3 gap-4">
        <div class="md:col-span-2 relative ar-16-10 bg-forest map-grid overflow-hidden">
          <div class="absolute" style="top:46%;left:48%"><div class="w-4 h-4 rounded-full" style="background:var(--brass);box-shadow:0 0 0 8px rgba(176,138,75,.3)"></div></div>
          ${p.location?.coords ? `<div class="absolute bottom-3 left-3 text-[12px] font-mono" style="color:var(--cream)">${regionLabel(p.regionSlug)} · ${p.location.coords}</div>` : ''}
          <a href="${p.location?.gmaps || '#'}" target="_blank" rel="noopener" class="absolute top-3 right-3 pill" style="background:var(--cream);text-decoration:none;color:inherit">${icon('ext','w-3.5 h-3.5')} Google Maps</a>
        </div>
        <ul class="text-[13.5px] space-y-3">${poi || '<li class="text-sage text-[13px]">Data POI segera tersedia.</li>'}</ul>
      </div>`;

    // Video
    if (p.video) {
      document.getElementById('detail-video').innerHTML = `
        <div class="eyebrow">Tur Video</div>
        <a href="${p.video.youtube}" target="_blank" rel="noopener" class="mt-4 relative ar-16-9 overflow-hidden border hair block group">
          <img class="w-full h-full object-cover" loading="lazy" src="${p.video.thumb}" alt="Tur video ${p.title}"/>
          <div class="absolute inset-0 flex items-center justify-center" style="background:rgba(23,34,28,.35)">
            <span class="w-16 h-16 rounded-full flex items-center justify-center" style="background:var(--cream)">${icon('play','w-6 h-6')}</span>
          </div>
          <div class="absolute bottom-4 left-4 text-[13px]" style="color:var(--cream)">${p.video.caption || 'YouTube'}</div>
        </a>`;
    }


  }

  function renderSidebar(p) {
    const a = p.agent || {};
    const waHref = a.whatsapp ? `https://wa.me/${a.whatsapp}?text=${encodeURIComponent('Halo, saya tertarik dengan listing ' + p.id + ' — ' + p.title)}` : '#';
    document.getElementById('detail-agent').innerHTML = `
      <div class="flex items-start gap-4">
        <div class="w-14 h-14 rounded-full flex items-center justify-center font-display text-[22px]" style="background:var(--cream-2)">${a.initials || 'GL'}</div>
        <div class="flex-1">
          <div class="text-[14px] font-medium">${a.name || '—'}</div>
          <div class="text-[12px] text-sage">${a.role || ''}</div>
        </div>
      </div>
      <div class="mt-5 grid gap-2">
        <a href="${waHref}" target="_blank" rel="noopener" class="btn-solid whatsapp justify-center text-[13px]">${icon('msg','w-4 h-4')} WhatsApp ${a.name?.split(' ')[0] || 'Agen'}</a>
      </div>`;

    const caveats = (p.caveats || []).map((c) =>
      `<li class="flex gap-2">${icon('info','w-3.5 h-3.5 mt-0.5 text-sage')} ${c}</li>`
    ).join('');
    if (caveats) {
      document.getElementById('detail-caveats').innerHTML = `
        <div class="tag text-sage">Perlu dipertimbangkan</div>
        <ul class="mt-3 text-[13px] space-y-2">${caveats}</ul>`;
    } else {
      document.getElementById('detail-caveats').remove();
    }
  }
})();
