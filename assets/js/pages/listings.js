(function () {
  const { site, listings } = window.GL_DATA;
  const params = new URLSearchParams(location.search);

  const state = {
    status: params.get('status') || '',
    type:   params.get('type')   || '',
    region: params.get('region') || '',
    q:      (params.get('q') || '').trim().toLowerCase(),
    page:   Math.max(1, Number(params.get('page')) || 1),
    perPage: 9
  };

  function applyFilters(rows) {
    return rows.filter((l) => {
      if (state.status && l.status !== state.status) return false;
      if (state.type && l.type !== state.type) return false;
      if (state.region && l.region !== state.region) return false;
      if (state.q) {
        const hay = `${l.title} ${l.area} ${l.typeLabel}`.toLowerCase();
        if (!hay.includes(state.q)) return false;
      }
      return true;
    });
  }

  function headlineLocation() {
    if (state.region) {
      const r = (site.regions || []).find((x) => x.slug === state.region);
      return r ? r.label : 'Jabodetabek';
    }
    return 'Jabodetabek';
  }

  function renderRegionFilter() {
    const container = document.getElementById('region-filter');
    if (!container) return;
    const regions = site.regions || [];
    container.innerHTML = regions.map((r) =>
      `<label class="flex items-center gap-2"><input type="checkbox" data-facet="region" value="${r.slug}"/> ${r.label}</label>`
    ).join('');
  }

  function render() {
    const filtered = applyFilters(listings);
    const total = filtered.length;
    const pages = Math.max(1, Math.ceil(total / state.perPage));
    if (state.page > pages) state.page = pages;
    const start = (state.page - 1) * state.perPage;
    const pageRows = filtered.slice(start, start + state.perPage);

    document.getElementById('lst-headline').innerHTML =
      `${state.status === 'disewa' ? 'Disewa' : 'Dijual'} di <em class="text-brass">${headlineLocation()}</em>`;
    document.getElementById('lst-count').innerHTML =
      `<b>${total.toLocaleString('id-ID')}</b> listing`;

    const grid = document.getElementById('lst-results');
    grid.innerHTML = pageRows.length
      ? pageRows.map((l) => GL.listingCard(l, { compact: true, dots: false })).join('')
      : `<div class="col-span-full border hair p-10 text-center bg-white">
           <div class="font-display text-[28px]">Tidak ada listing yang cocok.</div>
           <p class="mt-2 text-[14px] text-sage">Coba ubah filter atau kata kunci.</p>
         </div>`;

    GL.attachImgFallback(grid);
    renderPagination(pages, total);
    bindFilters();
  }

  function renderPagination(pages, total) {
    const host = document.getElementById('lst-pagination');
    if (pages <= 1) { host.innerHTML = ''; return; }

    const btns = [];
    btns.push(`<button class="pill" data-page="${Math.max(1, state.page - 1)}" ${state.page === 1 ? 'disabled' : ''}>‹</button>`);
    const maxBtns = Math.min(pages, 5);
    for (let i = 1; i <= maxBtns; i++) {
      btns.push(`<button class="pill ${i === state.page ? 'active' : ''}" data-page="${i}">${i}</button>`);
    }
    if (pages > maxBtns) {
      btns.push(`<span class="px-1 text-sage self-center">…</span>`);
      btns.push(`<button class="pill ${pages === state.page ? 'active' : ''}" data-page="${pages}">${pages}</button>`);
    }
    btns.push(`<button class="pill" data-page="${Math.min(pages, state.page + 1)}" ${state.page === pages ? 'disabled' : ''}>›</button>`);

    host.innerHTML = `<div class="flex gap-1">${btns.join('')}</div>`;
    host.querySelectorAll('button[data-page]').forEach((b) => {
      b.addEventListener('click', () => {
        state.page = Number(b.dataset.page);
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function bindFilters() {
    var kwInput = document.getElementById('lst-keyword');
    if (kwInput) {
      kwInput.value = state.q;
      kwInput.addEventListener('input', function () {
        state.q = kwInput.value.trim().toLowerCase();
        state.page = 1;
        render();
      });
    }

    document.querySelectorAll('[data-facet="status"]').forEach((el) => {
      el.checked = el.value === state.status;
      el.addEventListener('change', () => {
        state.status = el.checked ? el.value : '';
        state.page = 1;
        render();
      });
    });
    document.querySelectorAll('[data-facet="region"]').forEach((el) => {
      el.checked = el.value === state.region;
      el.addEventListener('change', () => {
        state.region = el.checked ? el.value : '';
        state.page = 1;
        render();
      });
    });
    document.querySelectorAll('[data-facet="type"]').forEach((el) => {
      el.checked = el.value === state.type;
      el.addEventListener('change', () => {
        state.type = el.checked ? el.value : '';
        document.querySelectorAll('[data-facet="type"]').forEach((o) => { if (o !== el) o.checked = false; });
        state.page = 1;
        render();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderRegionFilter();
    render();
  });
})();
