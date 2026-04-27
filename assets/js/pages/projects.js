(function () {
  const { developers, projects } = window.GL_DATA;
  const dev = GL.getParam('developer', '');

  GL.renderInto('#proj-dev-grid', developers.map((d) => {
    const active = d.slug === dev;
    return `
      <a class="logo-tile -m-px ${active ? 'bg-ink' : ''}" href="projects.html${active ? '' : '?developer=' + d.slug}">
        <div class="text-center px-4">
          <div class="lg-mark font-display text-[22px]" ${active ? 'style="color:var(--brass)"' : ''}>${d.name}</div>
          <div class="lg-sub tag text-sage mt-1" ${active ? 'style="color:rgba(244,239,230,.6)"' : ''}>Developer</div>
        </div>
      </a>`;
  }).join(''));

  const rows = dev ? projects.filter((p) => p.developerSlug === dev) : projects;
  const grid = document.getElementById('proj-grid');
  grid.innerHTML = rows.length
    ? rows.map(GL.projectCard).join('')
    : `<div class="col-span-full border hair p-10 text-center bg-white">
         <div class="font-display text-[28px]">Belum ada proyek untuk developer ini.</div>
         <p class="mt-2 text-[14px] text-sage">Coba pilih developer lain di atas.</p>
       </div>`;

  const h = document.getElementById('proj-headline');
  const activeDev = developers.find((d) => d.slug === dev);
  h.innerHTML = activeDev
    ? `Proyek dari <em class="text-brass">${activeDev.name}</em>`
    : `Proyek baru<br/><em class="text-brass">dari developer pilihan.</em>`;

  document.getElementById('proj-count').textContent = `${rows.length} proyek aktif`;

  var waCta = document.getElementById('proj-wa-cta');
  if (waCta) waCta.href = 'https://wa.me/' + (GL_DATA.site.whatsapp || '');

  GL.attachImgFallback();
})();
