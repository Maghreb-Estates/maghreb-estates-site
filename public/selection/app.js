// Client selection view (Market data · Selection).
// Loads data/<id>.json (encrypted with the client's access code), decrypts it in the browser
// and renders the selected projects. Build a selection with scripts/selection/build-selection.mjs.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (n) => Math.round(n).toLocaleString('en-GB');
  const k = (n) => (n >= 1e6 ? (n / 1e6).toFixed(2).replace(/0$/, '') + 'M' : Math.round(n / 1000) + 'k');
  const pct = (v) => (v * 100).toFixed(1) + '%';
  const norm = (s) => s.normalize('NFKC').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const params = new URLSearchParams(location.search);
  const sid = (params.get('s') || '').toLowerCase().replace(/[^a-z0-9-]/g, '');
  const STORE = 'sel_' + sid;

  async function decrypt(env, code) {
    const enc = new TextEncoder();
    const base = await crypto.subtle.importKey('raw', enc.encode(norm(code)), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(env.salt), iterations: env.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(env.iv) }, key, b64(env.ct));
    return JSON.parse(new TextDecoder().decode(pt));
  }

  // ---------- calculations ----------
  const price = (u) => u.m2 * u.ppm;
  const compsFor = (p, u) => (p.comps || []).filter((c) => !u || c.beds === u.beds);
  const range = (arr) => { const s = arr.slice().sort((a, b) => a - b); const m = s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2; return { min: s[0], max: s[s.length - 1], med: m, n: s.length }; };
  // "Well-managed" = comparables booked at least TOP % of the nights (set per selection as topOcc).
  let TOP = 70;
  const isTop = (c) => c.occ >= TOP;
  const yieldTxt = (p, u) => {
    const cs = compsFor(p, u); if (!cs.length) return '—';
    const pr = price(u); const all = range(cs.map((c) => c.revenue));
    const top = cs.filter(isTop);
    const span = (r) => (r.n === 1 ? pct(r.min / pr) : `${pct(r.med / pr)} <small class="muted">(${pct(r.min / pr)} – ${pct(r.max / pr)})</small>`);
    if (!top.length) return span(all);
    return `${span(range(top.map((c) => c.revenue)))}${top.length < cs.length ? `<br><small class="muted">all ${all.n} listings: ${pct(all.med / pr)}</small>` : ''}`;
  };

  // Two headline tiles above the comparable cards: well-managed vs all listings.
  function summary(p, comps) {
    const u = p.units.find((x) => comps.some((c) => c.beds === x.beds)); if (!u) return '';
    const cs = comps.filter((c) => c.beds === u.beds), top = cs.filter(isTop), pr = price(u);
    const tile = (cls, label, arr) => { const r = range(arr.map((c) => c.revenue)); const adr = range(arr.map((c) => c.adr)); const occ = range(arr.map((c) => c.occ));
      return `<div class="sum ${cls}"><div class="l">${label}</div><div class="v">${fmt(r.med)} <small>MAD / yr</small></div>
        <div class="s">${pct(r.med / pr)} gross on the ${esc(u.label.split(' + ')[0])} · ${fmt(adr.med)} MAD / night · ${occ.med.toFixed(0)}% booked</div></div>`; };
    return `<div class="sumrow">${top.length ? tile('top', `Well-managed (${TOP}%+ booked) · median of ${top.length}`, top) : ''}${tile('', `All ${cs.length} listings · median`, cs)}</div>`;
  }

  // ---------- render ----------
  function render(D) {
    const P = D.projects;
    TOP = D.topOcc || 70;
    document.title = `Selection ${D.id} · Market data — Maghreb Estates`;
    $('#eyebrow').textContent = `Maghreb Estates · Market data · Selection ${D.id}`;
    $('#title').textContent = `${D.city} · ${P.length} selected projects`;
    $('#metaLine').textContent = `Prepared for ${D.client} · generated ${new Date(D.generated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })} · holiday-rental data: AirROI · project data: AAFER Immobilier`;
    $('#activeBar').innerHTML = `<span class="lbl">Selection</span>` + P.map((p) => `<span class="chip"><span class="dot"></span>${esc(p.name)}</span>`).join('') +
      (D.filters || []).map((f) => `<span class="chip plain">${esc(f)}</span>`).join('');
    $('#foot').innerHTML = 'Holiday-rental figures are AirROI estimates for the listed properties: gross, before costs, not guaranteed. Prices, availability, payment terms and delivery are confirmed per apartment. Map: Esri, © OpenStreetMap contributors.';

    const tabs = [['overview', 'Overview'], ...P.map((p) => [p.key, p.name]), ['costs', 'Costs & payment'], ['method', 'Data & method']];
    $('#tabs').innerHTML = tabs.map(([id, l]) => `<button role="tab" data-tab="${id}">${esc(l)}</button>`).join('');
    $('#panels').innerHTML = tabs.map(([id]) => `<section data-panel="${id}" class="hidden"></section>`).join('');

    // Overview
    const ov = $('[data-panel="overview"]');
    ov.innerHTML = `<div class="grid3">${P.map((p) => {
      const pr = p.units.map(price); const cs = p.comps || [];
      const tops = cs.filter(isTop);
      const rr = cs.length ? range((tops.length ? tops : cs).map((c) => c.revenue)) : null;
      const ppm = [...new Set(p.units.map((u) => u.ppm))].sort((a, b) => a - b);
      return `<article class="pcard"><img src="${p.photo}" alt="${esc(p.name)}" loading="lazy" />
        <div class="body"><div class="tag">${esc(p.position)}</div><h4>${esc(p.name)}</h4>
        <div class="stats">
          <div class="stat"><div class="l">From</div><div class="v">${k(Math.min(...pr))} <small>MAD</small></div></div>
          <div class="stat"><div class="l">Price per m²</div><div class="v">${ppm.map((x) => fmt(x)).join('–')}</div></div>
          <div class="stat"><div class="l">${p.status === 'Ready' ? 'Ready' : 'Delivery'}</div><div class="v">${esc(p.delivery)}</div></div>
          <div class="stat"><div class="l">${tops.length ? 'Income / yr, well-managed' : 'Comparable income / yr'}</div><div class="v">${rr ? (rr.n > 1 ? `${k(rr.min)}–${k(rr.max)}` : k(rr.min)) : '<small>being added</small>'}</div></div>
        </div>
        <button class="btn go" data-goto="${p.key}">View ${esc(p.name)} →</button></div></article>`;
    }).join('')}</div>
    <div class="panel"><h3>Where they are</h3><p class="desc">The three selected projects${P.some((p) => (p.comps || []).some((c) => c.lat)) ? ' and the comparable rentals' : ''}.</p><div id="map"></div></div>
    <div class="panel"><h3>All available apartments</h3><p class="desc">Gross yield = income of comparable holiday rentals (same number of bedrooms) ÷ price, before costs. Main figure: well-managed listings (${TOP}%+ of nights booked), median with range in brackets; below it, the median of all listings.</p>
      <div class="tbl-wrap"><table><thead><tr><th>Project</th><th>Apartment</th><th>Floor</th><th>View</th><th class="r">m²</th><th class="r">Price / m²</th><th class="r">Price (MAD)</th><th class="r">Gross yield</th></tr></thead><tbody>
      ${P.flatMap((p) => p.units.map((u) => `<tr><td class="pname">${esc(p.name)}</td><td>${esc(u.label)}</td><td>${esc(u.floor)}</td><td>${esc(u.view)}</td><td class="r num">${u.m2}</td><td class="r num">${fmt(u.ppm)}</td><td class="r num"><b>${fmt(price(u))}</b></td><td class="r num yield">${yieldTxt(p, u)}</td></tr>`)).join('')}
      </tbody></table></div></div>`;

    // Project tabs
    P.forEach((p) => {
      const el = $(`[data-panel="${p.key}"]`);
      const comps = (p.comps || []).slice().sort((a, b) => (a.rank || 99) - (b.rank || 99));
      const mainUnit = p.units[0];
      el.innerHTML = `<div class="hero"><img src="${p.photo}" alt="${esc(p.name)}" />
        <div><div class="tag">${esc(p.position)}</div><h2>${esc(p.name)}: ${esc(p.headline)}</h2>
          <div class="facts">${p.facts.map(([l, v]) => `<div class="fact"><div class="l">${esc(l)}</div><div class="v">${esc(v)}</div></div>`).join('')}</div>
          <div class="lists"><div><h5>On foot</h5><ul>${p.walk.map(([l, m]) => `<li><span>${esc(l)}</span><span class="m">${m} min</span></li>`).join('')}</ul></div>
          <div><h5>By car</h5><ul>${p.car.map(([l, m]) => `<li><span>${esc(l)}</span><span class="m">${m} min</span></li>`).join('')}</ul></div></div>
          <ul class="bullets">${p.building.map((b) => `<li>${esc(b)}</li>`).join('')}</ul></div></div>
        <div class="panel"><h3>Available apartments</h3>${p.units.some((u) => u.areaNote) ? `<p class="desc">${esc(p.units.find((u) => u.areaNote).areaNote)}</p>` : '<p class="desc">Prices as quoted by the developer.</p>'}
          <div class="tbl-wrap"><table><thead><tr><th>Apartment</th><th>Floor</th><th>View</th><th class="r">m²</th><th class="r">Price / m²</th><th class="r">Price (MAD)</th><th class="r">Gross yield</th></tr></thead><tbody>
          ${p.units.map((u) => `<tr><td class="pname">${esc(u.label)}</td><td>${esc(u.floor)}</td><td>${esc(u.view)}</td><td class="r num">${u.m2}</td><td class="r num">${fmt(u.ppm)}</td><td class="r num"><b>${fmt(price(u))}</b></td><td class="r num yield">${yieldTxt(p, u)}</td></tr>`).join('')}
          </tbody></table></div></div>
        <div class="panel"><h3>Comparable holiday rentals</h3><p class="desc">Real listings near ${esc(p.name)}, with their last 12 months on AirROI. Well-managed listings (${TOP}%+ of nights booked) show what is achievable here with good photos, pricing and hosting; the others are shown for completeness. Open a listing to check its calendar and prices yourself.</p>
          ${comps.length ? summary(p, comps) : ''}
          ${comps.length ? `<div class="comps">${comps.map((c) => {
            const u = p.units.find((x) => x.beds === c.beds) || mainUnit;
            return `<article class="comp"><img src="${c.img}" alt="${esc(c.title)}" loading="lazy" />
              <div class="body">${isTop(c) ? `<span class="badge">Well-managed · ${c.occ.toFixed(0)}% booked</span>` : ''}<h4>${esc(c.title)}</h4>
                <div class="meta">${c.beds} bedroom${c.beds > 1 ? 's' : ''} · ${c.baths} bath${c.baths > 1 ? 's' : ''} · ${c.guests} guests${c.rating ? ` · <span class="star">★</span> ${c.rating.toFixed(1)} (${c.reviews} reviews)` : ''}${c.sea ? ' · sea view' : ''}</div>
                <div class="cstats"><div class="first"><div class="l">Income / year</div><div class="v big">${fmt(c.revenue)} <small class="muted">MAD</small></div></div>
                  <div><div class="l">Avg. nightly rate</div><div class="v">${c.adrApprox ? '≈' : ''}${fmt(c.adr)}</div></div>
                  <div><div class="l">Occupancy</div><div class="v">${c.occ.toFixed(0)}%</div></div></div>
                ${c.note ? `<div class="note">${esc(c.note)}${c.cleaning ? ` · cleaning fee ${fmt(c.cleaning)} MAD` : ''}</div>` : ''}
                <div class="foot"><span class="ylabel">On the ${esc(u.label.split(' + ')[0])}: <b class="yield">${pct(c.revenue / price(u))}</b> gross</span>
                  <a class="btn accent" href="${esc(c.url)}" target="_blank" rel="noopener">Open listing ↗</a></div></div></article>`;
          }).join('')}</div>` : `<div class="empty">Comparable listings for ${esc(p.name)} are being added to this selection.</div>`}</div>
        <div class="panel"><h3>Floor plans</h3><p class="desc">Click a plan to enlarge.</p><div class="plans">${p.plans.map((pl) => `<figure data-full="${pl.img}"><img src="${pl.img}" alt="${esc(pl.label)}" loading="lazy" /><figcaption>${esc(pl.label)}</figcaption></figure>`).join('')}</div></div>`;
    });

    // Costs
    const C = D.costs, base = C.lines.reduce((s, l) => s + l[1], 0);
    const costCard = (c) => `<div class="panel cost"><div class="tag">${esc(c.title)}</div><h4>${c.steps.length} steps</h4><ol>${c.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
      ${C.lines.map(([l, v]) => `<div class="line"><span>${esc(l)}</span><span class="num">${v === 1.1 || v === 0.5 ? '±' : ''}${v}%</span></div>`).join('')}
      <div class="line"><span>Agency fee</span><span class="num">${c.agency}%</span></div>
      <div class="line total"><span>Total on top of the price</span><span class="num">±${(Math.round((base + c.agency) * 2) / 2).toString()}%</span></div></div>`;
    $('[data-panel="costs"]').innerHTML = `<div class="grid2">${costCard(C.offplan)}${costCard(C.ready)}</div>`;

    // Method
    $('[data-panel="method"]').innerHTML = `<div class="panel"><h3>How to read the figures</h3><p class="desc">Holiday-rental results of real listings over the last 12 months (AirROI).</p>
      <div class="defs"><div class="def"><b>Nightly rate</b><span>Average price paid per booked night.</span></div><div class="def"><b>Occupancy</b><span>Share of available nights that were booked.</span></div>
      <div class="def"><b>Income / year</b><span>AirROI estimate of a full year of income for the listing.</span></div><div class="def"><b>Gross yield</b><span>Income per year ÷ purchase price, before costs.</span></div></div></div>
      <div class="panel"><h3>How the comparables were chosen</h3><p class="desc" style="font-size:14px">Same street or within a few minutes’ walk, same number of bedrooms, active for a full year. Each card links to the live listing, so prices and calendars can be checked directly.</p></div>
      <div class="panel"><h3>Well-managed listings</h3><p class="desc" style="font-size:14px">Listings booked on ${TOP}% or more of their nights. They are comparable apartments in the same streets; the difference with the rest is mostly pricing, photos, reviews and hosting. Their results show what is achievable here with good management. The median of all listings is always shown next to it.</p></div>
      <div class="panel"><h3>Sources</h3><p class="desc" style="font-size:14px">Holiday rentals: AirROI (12 months). Projects, prices per m², plans and distances: AAFER Immobilier, December 2026. Estimates based on market data, not guaranteed.</p></div>`;

    // Tabs
    const show = (id) => {
      if (!tabs.some(([t]) => t === id)) id = 'overview';
      document.querySelectorAll('[data-panel]').forEach((s) => s.classList.toggle('hidden', s.dataset.panel !== id));
      document.querySelectorAll('#tabs button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === id)));
      if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
      if (id === 'overview') initMap(P);
      window.scrollTo({ top: 0 });
    };
    $('#tabs').addEventListener('click', (e) => { const b = e.target.closest('button[data-tab]'); if (b) show(b.dataset.tab); });
    document.addEventListener('click', (e) => {
      const g = e.target.closest('[data-goto]'); if (g) show(g.dataset.goto);
      const f = e.target.closest('figure[data-full]'); if (f) { $('#lightbox img').src = f.dataset.full; $('#lightbox').classList.remove('hidden'); }
    });
    $('#lightbox').addEventListener('click', () => $('#lightbox').classList.add('hidden'));
    $('#printBtn').addEventListener('click', () => window.print());
    show(location.hash.slice(1) || 'overview');
  }

  let mapDone = false;
  function initMap(P) {
    if (mapDone || !window.maplibregl) return; mapDone = true;
    const pts = P.map((p) => [p.lon, p.lat]);
    const map = new maplibregl.Map({
      container: 'map', attributionControl: false, cooperativeGestures: true,
      style: { version: 8, sources: { esri: { type: 'raster', tileSize: 256, tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'] } }, layers: [{ id: 'esri', type: 'raster', source: 'esri' }] },
      center: [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length], zoom: 14.3,
    });
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
    map.addControl(new maplibregl.AttributionControl({ compact: true, customAttribution: 'Esri, © OpenStreetMap contributors' }));
    P.forEach((p) => {
      const el = document.createElement('div'); el.className = 'mk'; el.textContent = p.name;
      new maplibregl.Marker({ element: el }).setLngLat([p.lon, p.lat]).addTo(map);
      (p.comps || []).filter((c) => c.lat).forEach((c) => { const e2 = document.createElement('div'); e2.className = 'mk comp'; e2.textContent = k(c.revenue); new maplibregl.Marker({ element: e2 }).setLngLat([c.lon, c.lat]).addTo(map); });
    });
  }

  // ---------- gate ----------
  async function boot() {
    const err = $('#gateErr');
    if (!sid) { err.textContent = 'This link is incomplete. Please use the link you received.'; $('#gateForm button').disabled = true; return; }
    let env;
    try { const r = await fetch(`data/${sid}.json`, { cache: 'no-store' }); if (!r.ok) throw 0; env = await r.json(); }
    catch { err.textContent = 'This selection could not be found.'; $('#gateForm button').disabled = true; return; }
    const open = async (code, silent) => {
      try {
        const D = await decrypt(env, code);
        try { sessionStorage.setItem(STORE, code); } catch { /* private mode */ }
        $('#gate').classList.add('hidden'); $('#app').classList.remove('hidden'); render(D);
      } catch { if (!silent) err.textContent = 'That access code is not correct.'; }
    };
    let saved = null; try { saved = sessionStorage.getItem(STORE); } catch { /* */ }
    if (saved) await open(saved, true);
    $('#gateForm').addEventListener('submit', async (e) => { e.preventDefault(); err.textContent = 'Opening…'; await open($('#gatePw').value); });
  }
  boot();
})();
