// Card renderers shared across pages. Pulls from window.GL_DATA + window.GL.
(function () {
  const icon = (window.GL && GL.icon) || ((id, cls) => `<svg class="${cls || 'w-4 h-4'}"><use href="#i-${id}"/></svg>`);
  window.GL = window.GL || {};

  // ----- Listing card (used on index "Properti pilihan" and listings.html results)
  GL.listingCard = function (l, opts = {}) {
    const href = `detail.html?id=${encodeURIComponent(l.id)}`;
    const badge = l.badge ? `<div class="absolute top-3 left-3 z-10 tag px-2 py-1" style="background:var(--cream)">${l.badge}</div>` : '';
    const dots = opts.dots !== false
      ? `<div class="absolute bottom-3 left-3 flex gap-1"><span class="dot on"></span><span class="dot"></span><span class="dot"></span></div>`
      : '';

    const chips = [];
    if (l.lt)  chips.push(`<span class="chip">${icon('ruler','w-3 h-3')}LT ${l.lt}</span>`);
    if (l.lb)  chips.push(`<span class="chip">${icon('ruler','w-3 h-3')}LB ${l.lb}</span>`);
    if (l.bed)  chips.push(`<span class="chip">${icon('bed','w-3 h-3')}${l.bed}</span>`);
    if (l.bath) chips.push(`<span class="chip">${icon('bath','w-3 h-3')}${l.bath}</span>`);
    if (l.car)  chips.push(`<span class="chip">${icon('car','w-3 h-3')}${l.car}</span>`);
    if (l.orientation) chips.push(`<span class="chip">${icon('compass','w-3 h-3')}${l.orientation}</span>`);

    const compact = opts.compact === true;
    const titleSize = compact ? 'text-[20px]' : 'text-[22px]';
    const priceSize = compact ? 'text-[20px]' : 'text-[22px]';

    const waBtn = compact ? '' : `
      <span class="whatsapp rounded-full w-9 h-9 flex items-center justify-center" aria-label="WhatsApp">
        ${icon('msg','w-4 h-4')}
      </span>`;

    return `
<a href="${href}" class="frame-card group-hover:zoom block" aria-label="${l.title}">
  <div class="relative ar-4-3 overflow-hidden">
    ${badge}
    <div class="absolute top-3 right-3 z-10 tag px-2 py-1 bg-ink" style="color:var(--cream)">${l.statusLabel}</div>
    <img class="w-full h-full object-cover hover-zoom" loading="lazy"
      src="${l.image}" data-fallback="${l.fallback || ''}" alt="${l.title}"/>
    ${dots}
  </div>
  <div class="p-4">
    <div class="flex items-center justify-between text-[11px] text-sage">
      <span class="font-mono uppercase tracking-[.14em]">${l.typeLabel} · ${l.id}</span>
      <span>${l.cert || ''}</span>
    </div>
    <h3 class="font-display ${titleSize} mt-1.5 leading-tight">${l.title}</h3>
    <div class="text-[13px] mt-0.5" style="color:var(--ink-soft)">${l.area}</div>
    <div class="flex items-end justify-between mt-4">
      <div>
        <div class="font-display ${priceSize} leading-none">${l.priceText}</div>
        <div class="text-[11px] text-sage mt-1 font-mono uppercase tracking-[.12em]">${l.priceUnit}</div>
      </div>
  
    </div>
    <div class="mt-4 pt-4 border-t hair flex flex-wrap gap-1.5">
      ${chips.join('')}
    </div>
  </div>
</a>`;
  };

  // ----- Project card (primary / proyek baru)
  GL.projectCard = function (p) {
    return `
<article class="frame-card group-hover:zoom">
  <a href="single-project.html?slug=${p.slug}" class="block">
    <div class="relative ar-4-3 overflow-hidden">
      <img class="w-full h-full object-cover hover-zoom" loading="lazy"
        src="${p.image}" data-fallback="${p.fallback || ''}" alt="${p.name}"/>
      <div class="absolute top-3 left-3 tag px-2 py-1" style="background:var(--cream)">${p.category}</div>
      <div class="absolute bottom-3 left-3 tag opacity-90" style="color:var(--cream)">By ${p.developer}</div>
    </div>
    <div class="p-5">
      <h3 class="font-display text-[24px] leading-tight">${p.name}</h3>
      <div class="text-[13px]" style="color:var(--ink-soft)">${p.region}</div>
      <div class="mt-4 flex items-end justify-between flex-wrap gap-3">
        <div>
          <div class="tag text-sage">Mulai dari</div>
          <div class="font-display text-[20px] mt-0.5">${p.priceFrom}</div>
        </div>
        <div class="flex gap-2">
          <button class="btn-ghost text-[11px]" style="padding:.5rem .7rem">${icon('file','w-3 h-3')} E-Brochure</button>
          <button class="btn-ghost text-[11px]" style="padding:.5rem .7rem">${icon('list','w-3 h-3')} Pricelist</button>
        </div>
      </div>
    </div>
  </a>
</article>`;
  };

  // ----- Developer tile (used in home + projects index)
  GL.developerTile = function (d) {
    return `
<a class="logo-tile -m-px" href="projects.html?developer=${d.slug}">
  <div class="text-center px-4">
    <div class="lg-mark font-display text-[22px]">${d.name}</div>
    <div class="lg-sub tag text-sage mt-1">Developer</div>
  </div>
</a>`;
  };

  // ----- Render helper: drop a string into a selector
  GL.renderInto = function (sel, html) {
    const el = document.querySelector(sel);
    if (el) el.innerHTML = html;
  };
})();
