((function () {
  var params = new URLSearchParams(location.search);
  var slug = params.get('slug');
  var proj = GL_DATA.projects.find(function (p) { return p.slug === slug; }) || GL_DATA.projects[0];

  document.getElementById('proj-breadcrumb-name').textContent = proj.name;
  document.title = proj.name + ' — Greenland Property';

  var galleryHtml = '<div class="col-span-2 md:col-span-2 row-span-2"><div class="ar-sq overflow-hidden"><img class="w-full h-full object-cover hover-zoom" src="' + proj.image + '" data-fallback="' + (proj.fallback || '') + '" alt="' + proj.name + '"/></div></div>';
  galleryHtml += '<div class="ar-sq overflow-hidden"><img class="w-full h-full object-cover hover-zoom" src="https://picsum.photos/seed/' + proj.slug + 'a/600/600" alt=""/></div>';
  galleryHtml += '<div class="ar-sq overflow-hidden"><img class="w-full h-full object-cover hover-zoom" src="https://picsum.photos/seed/' + proj.slug + 'b/600/600" alt=""/></div>';
  galleryHtml += '<div class="ar-sq overflow-hidden"><img class="w-full h-full object-cover hover-zoom" src="https://picsum.photos/seed/' + proj.slug + 'c/600/600" alt=""/></div>';
  GL.renderInto('#proj-gallery', galleryHtml);

  GL.renderInto('#proj-head', '<h1 class="font-display text-[36px] md:text-[56px] leading-tight">' + proj.name + '</h1><div class="tag text-sage mt-3">' + proj.developer + ' · ' + proj.region + '</div><div class="font-display text-[24px] mt-4">' + proj.priceFrom + '</div>');

  var desc = 'Proyek berkualitas dari <strong>' + proj.developer + '</strong> di ' + proj.region + '. ' + proj.category + ' dengan fasilitas lengkap dan lokasi strategis.';
  GL.renderInto('#proj-description', '<div class="text-[15px] leading-relaxed" style="color:var(--ink-soft)">' + desc + '</div>');

  GL.renderInto('#proj-cta', '<div class="text-center"><a href="https://wa.me/' + (GL_DATA.site.whatsapp || '') + '" target="_blank" rel="noopener" class="whatsapp justify-center mb-3 w-full">' + GL.icon('wa', 'w-4 h-4') + ' Tanya via WhatsApp</a><button class="btn-ghost justify-center w-full mt-2">' + GL.icon('file', 'w-4 h-4') + ' E-Brochure</button></div>');

  var tabData = {
    highlight: '<p class="text-[14px]" style="color:var(--ink-soft)">Lokasi strategis di ' + proj.region + '. Akses mudah ke jalan utama dan transportasi publik. Cocok untuk investasi maupun hunian keluarga.</p>',
    floorplan: '<p class="text-[14px]" style="color:var(--ink-soft)">Floor plan tersedia. Silakan minta via WhatsApp atau unduh E-Brochure.</p>',
    brochure: '<p class="text-[14px]" style="color:var(--ink-soft)">E-Brochure tersedia untuk download. Hubungi kami via WhatsApp.</p>',
    pricelist: '<p class="text-[14px]" style="color:var(--ink-soft)">Price list terbaru tersedia. Hubungi kami untuk informasi harga unit.</p>',
    media: '<div class="grid grid-cols-3 gap-3"><div class="ar-sq overflow-hidden"><img src="https://picsum.photos/seed/' + proj.slug + 'm1/400/400" alt=""/></div><div class="ar-sq overflow-hidden"><img src="https://picsum.photos/seed/' + proj.slug + 'm2/400/400" alt=""/></div><div class="ar-sq overflow-hidden"><img src="https://picsum.photos/seed/' + proj.slug + 'm3/400/400" alt=""/></div></div>',
    info: '<div class="text-[14px]" style="color:var(--ink-soft)"><div class="mb-3"><span class="tag text-sage">Developer</span><span class="ml-3">' + proj.developer + '</span></div><div class="mb-3"><span class="tag text-sage">Kategori</span><span class="ml-3">' + proj.category + '</span></div><div class="mb-3"><span class="tag text-sage">Lokasi</span><span class="ml-3">' + proj.region + '</span></div><div class="mb-3"><span class="tag text-sage">Harga</span><span class="ml-3">' + proj.priceFrom + '</span></div></div>'
  };

  GL.renderInto('#proj-tab-content', tabData.highlight);

  document.getElementById('proj-tabs').addEventListener('click', function (e) {
    var btn = e.target.closest('.tab');
    if (!btn) return;
    document.querySelectorAll('#proj-tabs .tab').forEach(function (t) { t.classList.remove('active'); });
    btn.classList.add('active');
    GL.renderInto('#proj-tab-content', tabData[btn.dataset.tab] || '');
  });

  GL.attachImgFallback();
})());
