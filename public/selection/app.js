// Client selection view (Market data · Selection).
// Loads data/<id>.json (encrypted with the client's access code), decrypts it in the browser
// and renders the selected projects. Build a selection with scripts/selection/build-selection.mjs.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (n) => Math.round(n).toLocaleString('en-GB');
  const k = (n) => (n >= 1e6 ? (n / 1e6).toFixed(2).replace(/0$/, '') + 'M' : Math.round(n / 1000) + 'k');
  const pct = (v, d = 1) => (v * 100).toFixed(d) + '%';
  const norm = (s) => s.normalize('NFKC').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const med = (a) => { const s = a.slice().sort((x, y) => x - y); const n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : NaN; };
  const params = new URLSearchParams(location.search);
  const sid = (params.get('s') || '').toLowerCase().replace(/[^a-z0-9-]/g, '');
  const STORE = 'sel_' + sid;
  const C = { green: '#1C2E1D', mid: '#34522e', ok: '#2f5f2a', sage: '#A9B5A3', accent: '#C4622D', gold: '#C9A84C', muted: '#55685a', border: '#d8d1c4', line: ['#2f5f2a', '#C4622D', '#C9A84C', '#6b7fa8', '#8a9a8a', '#9b3b1c'] };

  async function deriveKey(env, code) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(norm(code)), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(env.salt), iterations: env.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  }
  async function openEnv(key, env) {
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(env.iv) }, key, b64(env.ct));
    return JSON.parse(new TextDecoder().decode(pt));
  }
  let KEY = null;
  // a listing's photos live in their own encrypted file, fetched the first time it is opened
  const gCache = {};
  const loadGallery = (c) => {
    const g = c.gallery; if (!g || !g.file) return Promise.resolve([c.img]);
    return (gCache[g.file] ||= fetch('data/' + g.file).then((r) => r.json()).then((env) => openEnv(KEY, env)).catch(() => [c.img]));
  };

  let D, TOP = 70;
  // pricedM2: area the price is based on, when part of it (a terrace) counts at half price
  const price = (u) => (u.pricedM2 || u.m2) * u.ppm;
  // ppmWas: price per m² before a developer discount
  const priceWas = (u) => (u && u.ppmWas ? (u.pricedM2 || u.m2) * u.ppmWas : null);
  // running costs of a holiday rental per year: % items on income, fixed items per year (assumptions in D.net)
  const netCalc = (rev, p, u, mgmt) => {
    const N = D.net; if (!N || !u || !rev) return null;
    const pc = (x) => rev * x / 100, util = N.utilitiesMonthly[u.beds] || N.utilitiesMonthly[2], svc = p.serviceMonthly || 0;
    const lines = [
      ['Airbnb host fee', pc(N.platformPct), `${N.platformPct}% of income`],
      [mgmt ? 'Co-host / management' : 'Management (self or family)', pc(mgmt), `${mgmt}% of income`],
      ['Cleaning & laundry', pc(N.cleaningPct), `${N.cleaningPct}% of income`],
      ['Utilities & internet', util * 12, `${fmt(util)} / month`],
      ['Service charges', svc * 12, `${fmt(svc)} / month${p.serviceEstimated ? ' (est.)' : ''}`],
      ['Maintenance & replacements', pc(N.maintenancePct), `${N.maintenancePct}% of income`],
      ['Insurance', N.insurance, 'per year'],
      ['Local taxes', N.localTax, 'per year'],
    ];
    const total = lines.reduce((t, l) => t + l[1], 0);
    return { lines, total, net: rev - total };
  };
  const MG = () => (D.net ? D.net.mgmtDefault : 0);
  const isTop = (c) => c.occ >= TOP;
  // listings of a project: its own, or a set shared by neighbouring projects (compGroup); order per project via rankBy
  const pool = (p) => p.comps || (D.compGroups || {})[p.compGroup] || [];
  const rk = (p, c) => (c.rankBy && c.rankBy[p.key]) || c.rank || 99;
  const compsOf = (p) => pool(p).slice().sort((a, b) => rk(p, a) - rk(p, b));
  const unitFor = (p) => p.units.find((u) => pool(p).some((c) => c.beds === u.beds)) || p.units[0];
  const stats = (cs) => ({ n: cs.length, rev: med(cs.map((c) => c.revenue)), occ: med(cs.map((c) => c.occ)), adr: med(cs.map((c) => c.adr)) });
  // view of a listing: 'full' | 'partial' | 'none' (unset = not recorded)
  const SEA = { full: 'sea view', partial: 'partial sea view', none: 'no sea view' };
  const hasSea = (c) => c.sea === 'full' || c.sea === 'partial';
  const seaBadge = (c) => (SEA[c.sea] ? `<span class="badge sea ${c.sea}">${SEA[c.sea]}</span>` : '');
  // listings grouped by view, side by side: median income, occupancy and rate, income vs the sea-view group
  const viewCmp = (cs) => {
    const gs = ['full', 'partial', 'none'].map((v) => ({ v, cs: cs.filter((c) => c.sea === v) })).filter((g) => g.cs.length);
    if (gs.length < 2 || !gs.some((g) => g.v !== 'none')) return '';
    const base = stats(gs[0].cs);
    return `<div class="vcmp" style="grid-template-columns:repeat(${gs.length},minmax(0,1fr))">${gs.map((g, i) => {
      const st2 = stats(g.cs), dv = Math.round((st2.rev / base.rev - 1) * 100);
      return `<div class="vg"><div class="vt"><span class="badge sea ${g.v}">${SEA[g.v]}</span><em>${g.cs.length}</em></div>
        <b class="mono vi">${k(st2.rev)}</b>${i ? `<i class="mono ${dv >= 0 ? 'up' : 'dn'}">${dv >= 0 ? '+' : '−'}${Math.abs(dv)}% vs ${SEA[gs[0].v]}</i>` : '<i class="mono">income / yr</i>'}
        <div class="vs"><span>${Math.round(st2.occ)}%<small>occ.</small></span><span>${fmt(st2.adr)}<small>rate</small></span></div></div>`; }).join('')}</div>`;
  };
  const bedsOf = (p) => [...new Set(pool(p).map((c) => c.beds))].filter((n) => p.units.some((u) => u.beds === n)).sort((a, b) => a - b);
  const compsB = (p, beds) => compsOf(p).filter((c) => c.beds === beds);
  const unitsB = (p, beds) => p.units.map((u, i) => ({ u, i })).filter((x) => x.u.beds === beds);
  const sumB = (p, beds) => { const cs = compsB(p, beds), t = cs.filter(isTop); return cs.length ? { all: stats(cs), top: t.length ? stats(t) : null, cs } : null; };
  const headline = (p) => sumB(p, unitFor(p).beds);
  // overview: plain average of listings booked at least ACTIVE% of nights (same rule for every project);
  // a project with 1- and 2-bed apartments shows the average of both, each on its cheapest apartment
  const ACTIVE = 50;
  const avgRev = (cs) => { const a = cs.filter((c) => c.occ >= ACTIVE), use = a.length ? a : cs; return use.length ? use.reduce((t, c) => t + c.revenue, 0) / use.length : null; };
  const ovFig = (p) => {
    const rows = bedsOf(p).map((n) => {
      const r = avgRev(compsB(p, n)), cu = unitsB(p, n).map((x) => x.u).sort((x, y) => price(x) - price(y))[0], from = price(cu), nc = netCalc(r, p, cu, MG());
      return r ? { n, rev: r, y: r / from, net: nc ? nc.net : null, ny: nc ? nc.net / from : null } : null; }).filter(Boolean);
    const av = (key) => rows.reduce((t, r) => t + r[key], 0) / rows.length;
    return rows.length ? { rev: av('rev'), y: av('y'), net: av('net'), ny: av('ny'), beds: rows.map((r) => r.n) } : null;
  };
  // per bedroom count: average of the listings booked ACTIVE%+ (headline), well-managed (TOP%+) and the best listing
  const mean = (a) => a.reduce((t, v) => t + v, 0) / a.length;
  const tiers = (p, beds) => {
    const cs = compsB(p, beds); if (!cs.length) return null;
    const act = cs.filter((c) => c.occ >= ACTIVE), t = cs.filter(isTop);
    const agg = (xs) => ({ n: xs.length, rev: mean(xs.map((c) => c.revenue)), occ: mean(xs.map((c) => c.occ)), adr: mean(xs.map((c) => c.adr)) });
    return { cs, avg: agg(act.length ? act : cs), top: t.length ? agg(t) : null, best: cs.slice().sort((x, y) => y.revenue - x.revenue)[0] };
  };
  // calculator starting points: the occupancy shown, with the nightly rate that gives exactly the income shown
  const preset = (T, kind, f) => {
    if (kind === 'best') return { adr: Math.round(T.best.adr), occ: Math.round(T.best.occ), lock: T.best.revenue };
    const g = kind === 'top' && T.top ? T.top : T.avg, occ = Math.round(g.occ);
    return { adr: Math.min(2000, Math.max(300, Math.round(g.rev / (occ / 100 * 365 * f)))), occ, lock: g.rev };
  };
  const ppmTxt = (us, f = k) => { const v = [...new Set(us.map((u) => u.ppm))].sort((a, b) => a - b); return v.length > 1 ? `${f(v[0])}–${f(v[v.length - 1])}` : f(v[0]); };
  const bedName = (n) => (n === 1 ? '1 bedroom' : n + ' bedrooms');
  // income per booked night above the nightly rate (cleaning fees, extras), taken from the listings themselves
  const extras = (cs) => med(cs.filter((c) => !c.adrApprox && c.adr && c.occ).map((c) => c.revenue / (c.adr * c.occ / 100 * 365)));

  // ---------- charts ----------
  const charts = {};
  const chart = (id, opt) => {
    const el = document.getElementById(id); if (!el || !window.echarts) return null;
    let c = echarts.getInstanceByDom(el) || echarts.init(el, null, { renderer: 'svg' });
    c.setOption(Object.assign({ textStyle: { fontFamily: 'Jost, system-ui, sans-serif', color: C.green }, animationDuration: 500 }, opt), true);
    charts[id] = c; return c;
  };
  addEventListener('resize', () => Object.values(charts).forEach((c) => c.resize()));
  const tip = { trigger: 'item', backgroundColor: '#fff', borderColor: C.border, textStyle: { color: C.green, fontSize: 12 } };
  const axisCommon = { axisLine: { lineStyle: { color: C.border } }, axisLabel: { color: C.muted, fontSize: 11, hideOverlap: true }, splitLine: { lineStyle: { color: '#ece7db' } } };

  // ---------- render ----------
  function render() {
    const P = D.projects;
    TOP = D.topOcc || 70;
    document.title = `Selection ${D.id} · Market data — Maghreb Estates`;
    $('#eyebrow').textContent = `Maghreb Estates · Market data · Selection ${D.id}`;
    $('#title').textContent = `${D.city} · ${P.length} selected projects`;
    $('#metaLine').textContent = `${new Date(D.generated).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })} · ${P.map((p) => p.name).join(' · ')} · AAFER Immobilier`;
    $('#activeBar').innerHTML = `<span class="lbl">Selection</span>` + P.map((p) => `<span class="chip"><span class="dot"></span>${esc(p.name)}</span>`).join('') + (D.filters || []).map((f) => `<span class="chip plain">${esc(f)}</span>`).join('');
    $('#foot').textContent = 'Holiday-rental figures: comparable listings, last 12 months; gross, before costs, not guaranteed. Monthly figures approximate. Prices and availability confirmed per apartment. Map: Esri, © OpenStreetMap contributors.';
    const tabs = [['overview', 'Overview'], ...P.map((p) => [p.key, p.name]), ['costs', 'Costs'], ['method', 'Method']];
    $('#tabs').innerHTML = tabs.map(([id, l]) => `<button role="tab" data-tab="${id}">${esc(l)}</button>`).join('');
    $('#panels').innerHTML = tabs.map(([id]) => `<section data-panel="${id}" class="hidden"></section>`).join('');
    renderOverview(P); P.forEach(renderProject); renderCosts(); renderMethod();

    const show = (id) => {
      if (!tabs.some(([t]) => t === id)) id = 'overview';
      $$('[data-panel]').forEach((s) => s.classList.toggle('hidden', s.dataset.panel !== id));
      $$('#tabs button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === id)));
      if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
      window.scrollTo({ top: 0 });
      if (id === 'overview') { initMap(P); drawOverview(P); }
      const p = P.find((x) => x.key === id); if (p) drawProject(p);
      if (id === 'costs') drawCosts();
    };
    $('#tabs').addEventListener('click', (e) => { const b = e.target.closest('button[data-tab]'); if (b) show(b.dataset.tab); });
    document.addEventListener('click', (e) => {
      const g = e.target.closest('[data-goto]'); if (g) show(g.dataset.goto);
      const f = e.target.closest('figure[data-full]'); if (f) { $('#lightbox img').src = f.dataset.full; $('#lightbox').classList.remove('hidden'); }
    });
    $('#lightbox').addEventListener('click', () => $('#lightbox').classList.add('hidden'));
    $('#printBtn').addEventListener('click', () => window.print());
    initListing();
    show(location.hash.slice(1) || 'overview');
  }

  const kpi = (l, v, s, cls = '') => `<div class="kpi ${cls}"><div class="lbl">${l}</div><div class="val">${v}</div>${s ? `<div class="sub">${s}</div>` : ''}</div>`;

  function renderOverview(P) {
    $('[data-panel="overview"]').innerHTML = `<div class="grid3">${P.map((p) => {
      const f = ovFig(p), cheap = p.units.slice().sort((x, y) => price(x) - price(y))[0], from = price(cheap);
      return `<article class="pcard" data-goto="${p.key}"><img src="${p.photo}" alt="${esc(p.name)}" loading="lazy" />
        <div class="body"><div class="tag">${esc(p.position)}</div><h4>${esc(p.name)}</h4>
        <div class="stats">
          <div class="stat"><div class="l">From${cheap.ppmWas ? ' <span class="dtag">discount</span>' : ''}</div><div class="v ${cheap.ppmWas ? 'disc' : ''}">${k(from)}${cheap.ppmWas ? ` <s>${k(priceWas(cheap))}</s>` : ''}</div></div>
          <div class="stat"><div class="l">Per m²</div><div class="v">${ppmTxt(p.units)}</div></div>
          <div class="stat"><div class="l">Avg income / yr</div><div class="v ok">${f ? k(f.rev) : '<small>soon</small>'}</div></div>
          <div class="stat"><div class="l">Est. net / yr</div><div class="v ok">${f && f.net ? k(f.net) : '—'}</div></div>
          <div class="stat"><div class="l">Avg gross yield</div><div class="v acc">${f ? pct(f.y) : '<small>soon</small>'}</div></div>
          <div class="stat"><div class="l">Est. net yield</div><div class="v ok">${f && f.ny ? pct(f.ny) : '—'}</div></div>
        </div><span class="more">${esc(p.status === 'Ready' ? 'Ready now' : 'Delivery ' + p.delivery)}${f ? ' · ' + f.beds.join(' & ') + ' bed' : ''} · open →</span></div></article>`;
    }).join('')}</div>
    <div class="grid2"><div class="panel"><h3>Price per m²</h3><div class="chart" id="ovPpm" style="height:260px"></div></div>
      <div class="panel"><h3>Yield <span class="hint">gross and estimated net · average of listings booked ${ACTIVE}%+</span></h3><div class="chart" id="ovYield" style="height:260px"></div></div></div>
    <div class="panel"><h3>Location</h3><div id="map"></div></div>
    <div class="panel"><h3>All available apartments</h3>
      <div class="tbl-wrap"><table><thead><tr><th>Project</th><th>Apartment</th><th>Floor</th><th class="r">m²</th><th class="r">Per m²</th><th class="r">Price (MAD)</th><th class="r">Avg gross yield</th><th class="r">Est. net yield</th></tr></thead><tbody>
      ${P.flatMap((p) => p.units.map((u) => { const r = avgRev(pool(p).filter((c) => c.beds === u.beds)), nc = netCalc(r, p, u, MG());
        return `<tr><td class="pname">${esc(p.name)}</td><td>${esc(u.label)}</td><td>${esc(u.floor)}</td><td class="r num">${u.m2}</td><td class="r num">${u.ppmWas ? `<s>${fmt(u.ppmWas)}</s><br><span class="disc">${fmt(u.ppm)}</span>` : fmt(u.ppm)}${u.pricedM2 ? `<br><small>terrace ${fmt(u.ppm / 2)}</small>` : ''}</td><td class="r num">${u.ppmWas ? `<s>${fmt(priceWas(u))}</s><br><b class="disc">${fmt(price(u))}</b>` : `<b>${fmt(price(u))}</b>`}</td><td class="r num yield">${r ? pct(r / price(u)) : '—'}</td><td class="r num nety">${nc ? pct(nc.net / price(u)) : '—'}</td></tr>`; })).join('')}
      </tbody></table></div></div>`;
  }
  function drawOverview(P) {
    const names = P.map((p) => p.name);
    chart('ovPpm', { grid: { left: 80, right: 128, top: 10, bottom: 24 }, tooltip: { ...tip, trigger: 'axis', axisPointer: { type: 'shadow' } },
      xAxis: { type: 'value', ...axisCommon, axisLabel: { ...axisCommon.axisLabel, formatter: (v) => k(v) } }, yAxis: { type: 'category', data: names, inverse: true, ...axisCommon, axisLabel: { color: C.green, fontSize: 13 } },
      series: [{ type: 'bar', barWidth: 22, data: P.map((p) => ({ value: Math.min(...p.units.map((u) => u.ppm)), itemStyle: { color: p.status === 'Ready' ? C.ok : C.sage, borderRadius: [0, 4, 4, 0] } })), label: { show: true, position: 'right', formatter: (d) => ppmTxt(P[d.dataIndex].units, fmt), fontFamily: 'DM Mono', color: C.green } }] });
    chart('ovYield', { grid: { left: 80, right: 60, top: 10, bottom: 46 }, tooltip: { ...tip, trigger: 'axis', axisPointer: { type: 'shadow' }, valueFormatter: (v) => (v == null ? 'data soon' : v.toFixed(1) + '%') },
      xAxis: { type: 'value', ...axisCommon, axisLabel: { ...axisCommon.axisLabel, formatter: '{value}%' } }, yAxis: { type: 'category', data: names, inverse: true, ...axisCommon, axisLabel: { color: C.green, fontSize: 13 } },
      legend: { bottom: 0, itemWidth: 12, itemHeight: 8, textStyle: { fontSize: 11, color: C.muted } },
      series: [['Gross', 'y', C.accent], ['Est. net', 'ny', C.ok]].map(([nm, key, col]) => ({ name: nm, type: 'bar', barWidth: 14, barGap: '20%',
        data: P.map((p) => { const f = ovFig(p); return { value: f && f[key] ? +(f[key] * 100).toFixed(1) : null, itemStyle: { color: col, borderRadius: [0, 4, 4, 0] } }; }),
        label: { show: true, position: 'right', fontFamily: 'DM Mono', fontSize: 11, color: C.green, formatter: (d) => (d.value == null ? '' : d.value.toFixed(1) + '%') } })) });
  }

  const state = {};
  function setBeds(p, beds) {
    const st = state[p.key], us = unitsB(p, beds), T = tiers(p, beds);
    Object.assign(st, { beds, filter: 'all', unit: us.length ? us[0].i : -1, f: extras(compsB(p, beds)) || extras(compsOf(p)) || 1 });
    Object.assign(st, T ? preset(T, 'avg', st.f) : { lock: null });
  }
  function renderProject(p) {
    if (!state[p.key]) { state[p.key] = { sort: 'revenue', metric: 'occ', adr: 0, occ: 0, mgmt: MG() }; setBeds(p, unitFor(p).beds); }
    const el = $(`[data-panel="${p.key}"]`), st = state[p.key], beds = st.beds, h = sumB(p, beds), cs = h ? h.cs : [], us = unitsB(p, beds);
    const u = st.unit >= 0 ? p.units[st.unit] : null, b = h ? (h.top || h.all) : null, types = bedsOf(p);
    ['bar_', 'sc_', 'mo_'].forEach((pre) => { const c = charts[pre + p.key]; if (c) { c.dispose(); delete charts[pre + p.key]; } });
    // one card per bedroom count: the side-by-side summary and the switch for everything below
    const bedCards = types.length > 1 ? `<div class="bedc-row" data-beds>${types.map((n) => {
      const hh = tiers(p, n), bb = hh.avg, uu = unitsB(p, n), from = uu.length ? Math.min(...uu.map((x) => price(x.u))) : null;
      return `<button class="bedc" data-b="${n}" aria-pressed="${n === beds}"><div class="bt">${bedName(n)}<span>${hh.cs.length} listing${hh.cs.length > 1 ? 's' : ''}</span></div>
        <div class="bv mono">${k(bb.rev)}<small> / yr · avg</small></div>
        <div class="bs"><span><i>Occ.</i><b class="mono">${Math.round(bb.occ)}%</b></span><span><i>Rate</i><b class="mono">${fmt(bb.adr)}</b></span><span><i>Yield</i><b class="mono acc">${from ? pct(bb.rev / from) : '—'}</b></span></div>
        <div class="bf">${from ? `from ${k(from)} MAD` : `no ${n}-bed in this selection`}</div></button>`; }).join('')}</div>` : '';
    const su = st.unit >= 0 ? p.units[st.unit] : null, pfrom = su ? price(su) : null, T = tiers(p, beds), A = T ? T.avg : null;
    const tv = (v, l, cls = '') => `<span class="tv"><b class="mono ${cls}">${v}</b><i>${l}</i></span>`;
    const nyOf = (rev) => { const nc = netCalc(rev, p, su, MG()); return nc && pfrom ? pct(nc.net / pfrom) : '—'; };
    const tier = (label, sub, rev, occ) => `<div class="tier"><div class="tl">${label}<em>${sub}</em></div>${tv(k(rev), '/ yr', 'ok')}${tv(pfrom ? pct(rev / pfrom) : '—', 'gross yield', 'acc')}${tv(nyOf(rev), 'est. net yield', 'ok')}${tv(Math.round(occ) + '%', 'occupancy')}</div>`;
    const same = T && T.top && T.top.n === 1 && isTop(T.best);
    const tierRow = T ? `<div class="tiers">${T.top && !same ? tier('Well-managed', `${T.top.n} listing${T.top.n > 1 ? 's' : ''} booked ${TOP}%+`, T.top.rev, T.top.occ) : ''}${tier(same ? 'Best listing · well-managed' : 'Best listing', esc(T.best.short || T.best.title) + (same ? ` · booked ${TOP}%+` : ''), T.best.revenue, T.best.occ)}</div>` : '';
    el.innerHTML = `
      <div class="phead"><img src="${p.photo}" alt="${esc(p.name)}" />
        <div><div class="tag">${esc(p.position)}</div><h2>${esc(p.name)}</h2>
          <div class="chips facts">${p.facts.map(([l, v]) => `<span class="chip plain"><b>${esc(l)}</b> ${esc(v)}</span>`).join('')}</div>
          <div class="chips walk">${p.walk.map(([l, m]) => `<span class="chip plain">${esc(l)} <span class="mono">${m}′</span></span>`).join('')}${p.car.map(([l, m]) => `<span class="chip plain car">${esc(l)} <span class="mono">${m}′ car</span></span>`).join('')}</div></div></div>
      ${bedCards}
      <div class="kpis">
        ${kpi('Price', su ? `<span class="${su.ppmWas ? 'disc' : ''}">${fmt(pfrom)}</span><small>MAD</small>` : '—', su ? (su.ppmWas ? `<s>${fmt(priceWas(su))}</s> <span class="dtag">AAFER discount</span>` : esc(su.label.split(' + ')[0] + (su.floor && su.floor !== 'TBC' ? ' · ' + su.floor + ' floor' : ''))) : `no ${beds}-bed in this selection`, su && su.ppmWas ? 'disck' : '')}
        ${kpi('Per m²', su ? `<span class="${su.ppmWas ? 'disc' : ''}">${fmt(su.ppm)}</span><small>MAD</small>` : '—', su ? (su.ppmWas ? `<s>${fmt(su.ppmWas)}</s> · ${su.m2} m²${su.floor && su.floor !== 'TBC' ? ' · ' + su.floor + ' floor' : ''}` : su.pricedM2 ? `${su.m2} m², terrace at half price` : `${su.m2} m²`) : '')}
        ${kpi('Avg income / yr', A ? fmt(A.rev) + '<small>MAD</small>' : '—', A ? `${A.n} listing${A.n > 1 ? 's' : ''} booked ${ACTIVE}%+` : 'listings soon', 'ok')}
        ${kpi('Avg gross yield', A && pfrom ? pct(A.rev / pfrom) : '—', A && pfrom ? `on ${fmt(pfrom)} MAD` : '', 'acc')}
        ${kpi('Avg occupancy', A ? Math.round(A.occ) + '%' : '—', A ? `rate ${fmt(A.adr)} MAD` : '')}
        ${(() => { const nc = A && su ? netCalc(A.rev, p, su, MG()) : null; return kpi('Est. net yield', nc && pfrom ? pct(nc.net / pfrom) : '—', nc ? `${fmt(nc.net)} MAD / yr after costs` : '', 'ok'); })()}
      </div>
      ${tierRow}
      ${cs.length ? `
      <div class="grid2">
        <div class="panel calc"><h3>Return calculator</h3>
          ${us.length > 1 && su ? `<div class="unitlbl print-only">${esc(su.label.split(' + ')[0])} · ${fmt(price(su))} MAD</div>` : ''}
          ${us.length > 1 ? `<div class="seg" data-units>${us.map((x) => `<button data-u="${x.i}" aria-pressed="${x.i === st.unit}">${esc(x.u.label.split(' + ')[0] + (us.some((y) => y !== x && y.u.label === x.u.label) && x.u.floor ? ' · ' + x.u.floor : ''))}</button>`).join('')}</div>` : `<div class="unitlbl">${u ? `${esc(u.label)} · ${fmt(price(u))} MAD` : `No ${beds}-bed apartment in this selection: income only`}</div>`}
          <div class="presets">${[['avg', 'Average'], ['top', 'Well-managed'], ['best', 'Best listing']].filter(([kk]) => kk !== 'top' || h.top).map(([kk, l]) => `<button class="btn small" data-preset="${kk}">${l}</button>`).join('')}</div>
          <label class="slider"><span>Nightly rate</span><input type="range" min="300" max="2000" step="1" data-k="adr" value="${st.adr}" /><b class="mono" data-out="adr"></b></label>
          <label class="slider"><span>Occupancy</span><input type="range" min="10" max="95" step="1" data-k="occ" value="${st.occ}" /><b class="mono" data-out="occ"></b></label>
          <div class="calcout"><div><div class="lbl">Income / yr</div><div class="big ok mono" data-out="inc"></div></div><div><div class="lbl">Gross yield</div><div class="big acc mono" data-out="yld"></div></div></div>
          <div class="scale" data-scale></div>
          <div class="calcnote">Income = rate × occupancy × 365 × <span class="mono" data-out="f"></span> <span title="Cleaning fees and extras, from these listings">ⓘ</span></div>
        </div>
        <div class="panel"><div class="ph"><h3>Income per listing${types.length > 1 ? ` <span class="hint">${beds} bed</span>` : ''}</h3>
          <div class="ctrl"><div class="seg" data-filter><button data-f="all" aria-pressed="true">All</button>${h.top ? `<button data-f="top" aria-pressed="false">${TOP}%+</button>` : ''}${cs.some(hasSea) ? '<button data-f="sea" aria-pressed="false">Sea view</button>' : ''}</div>
          <div class="seg" data-sort>${[['revenue', 'Income'], ['occ', 'Occ.'], ['adr', 'Rate']].map(([kk, l]) => `<button data-s="${kk}" aria-pressed="${st.sort === kk}">${l}</button>`).join('')}</div></div></div>
          <div class="chart" id="bar_${p.key}" style="height:${Math.max(220, cs.length * 56 + 40)}px"></div>${viewCmp(cs)}</div>
      </div>
      ${D.net && su ? `<div class="panel netp"><div class="ph"><h3>Net income <span class="hint">estimate for the scenario above · before income tax</span></h3>
        <div class="seg" data-mgmt>${D.net.mgmtOptions.map((m) => `<button data-mg="${m}" aria-pressed="${m === st.mgmt}">${m ? `Co-host ${m}%` : 'Self-managed'}</button>`).join('')}</div></div>
        <div class="netg"><div data-netlines></div><div class="netsum" data-netsum></div></div></div>` : ''}
      <div class="grid2">
        <div class="panel"><h3>Nightly rate × occupancy <span class="hint">bubble = income</span></h3><div class="chart" id="sc_${p.key}" style="height:320px"></div></div>
        <div class="panel"><div class="ph"><h3>By month <span class="hint">approx.</span></h3>
          <div class="seg" data-metric>${[['occ', 'Occupancy'], ['rev', 'Income'], ['adr', 'Rate']].map(([kk, l]) => `<button data-m="${kk}" aria-pressed="${st.metric === kk}">${l}</button>`).join('')}</div></div>
          <div class="chart" id="mo_${p.key}" style="height:320px"></div></div>
      </div>
      <div class="panel"><h3>Listings</h3><div class="rows" data-rows></div></div>` : `<div class="empty">Comparable listings for ${esc(p.name)} are being added.</div>`}
      ${(() => { const mine = (pl) => p.plans.length < 2 || !su || pl.label.includes(`${su.m2} m²`);
        return `<div class="panel plans-panel ${p.plans.some(mine) ? '' : 'plans-none'}"><h3>Floor plans</h3><div class="plans">${p.plans.map((pl) => `<figure data-full="${pl.img}" class="${mine(pl) ? '' : 'plan-off'}"><img src="${pl.img}" alt="${esc(pl.label)}" /><figcaption>${esc(pl.label)}</figcaption></figure>`).join('')}</div></div>`; })()}`;
    el.querySelector('[data-beds]')?.addEventListener('click', (e) => { const bt = e.target.closest('button[data-b]'); if (!bt || +bt.dataset.b === st.beds) return; setBeds(p, +bt.dataset.b); renderProject(p); drawProject(p); });
    if (!cs.length) return;
    // controls
    const seg = (sel, attr, key) => el.querySelector(sel)?.addEventListener('click', (e) => { const bt = e.target.closest('button'); if (!bt) return; st[key] = bt.dataset[attr]; $$(`${sel} button`, el).forEach((x) => x.setAttribute('aria-pressed', String(x === bt))); drawProject(p); });
    seg('[data-filter]', 'f', 'filter'); seg('[data-sort]', 's', 'sort'); seg('[data-metric]', 'm', 'metric');
    el.querySelector('[data-mgmt]')?.addEventListener('click', (e) => { const bt = e.target.closest('button[data-mg]'); if (!bt) return; st.mgmt = +bt.dataset.mg; $$('[data-mgmt] button', el).forEach((x) => x.setAttribute('aria-pressed', String(x === bt))); drawProject(p, true); });
    el.querySelector('[data-units]')?.addEventListener('click', (e) => { const bt = e.target.closest('button'); if (!bt || +bt.dataset.u === st.unit) return; st.unit = +bt.dataset.u; renderProject(p); drawProject(p); });
    el.querySelector('.presets').addEventListener('click', (e) => {
      const bt = e.target.closest('[data-preset]'); if (!bt) return;
      const pick = preset(tiers(p, st.beds), bt.dataset.preset, st.f);
      Object.assign(st, pick); $('[data-k="adr"]', el).value = st.adr; $('[data-k="occ"]', el).value = st.occ; drawProject(p);
    });
    $$('input[type=range]', el).forEach((r) => r.addEventListener('input', () => { st[r.dataset.k] = +r.value; st.lock = null; drawProject(p, true); }));
  }

  function drawProject(p, calcOnly) {
    const el = $(`[data-panel="${p.key}"]`), st = state[p.key], all = compsB(p, st.beds);
    if (!all.length) return;
    const u = st.unit >= 0 ? p.units[st.unit] : null, pr = u ? price(u) : null;
    const inc = st.lock != null ? st.lock : st.adr * (st.occ / 100) * 365 * st.f;
    $('[data-out="adr"]', el).textContent = fmt(st.adr) + ' MAD'; $('[data-out="occ"]', el).textContent = st.occ + '%';
    $('[data-out="inc"]', el).textContent = fmt(inc) + ' MAD'; $('[data-out="f"]', el).textContent = st.f.toFixed(2); $('[data-out="yld"]', el).textContent = pr ? pct(inc / pr) : '—';
    // yield scale: each listing's income on this apartment vs the scenario
    if (pr) {
      const ys = all.map((c) => ({ s: c.short || c.title, y: c.revenue / pr, top: isTop(c) }));
      const maxY = Math.max(0.16, ...ys.map((x) => x.y), inc / pr) * 1.05;
      $('[data-scale]', el).innerHTML = `<div class="track">${ys.map((x) => `<span class="pin ${x.top ? 'top' : ''}" style="left:${x.y / maxY * 100}%" title="${esc(x.s)}: ${pct(x.y)}"></span>`).join('')}<span class="pin me" style="left:${inc / pr / maxY * 100}%"></span></div>
      <div class="scalelbl"><span>0%</span><span>● listings · <b style="color:${C.accent}">◆</b> you</span><span>${pct(maxY, 0)}</span></div>`;
    } else $('[data-scale]', el).innerHTML = '';
    const nl = $('[data-netlines]', el);
    if (nl && u) {
      const nc = netCalc(inc, p, u, st.mgmt);
      nl.innerHTML = `<table class="nett"><tr><td>Income (scenario)</td><td class="r mono ok">${fmt(inc)}</td><td></td></tr>${nc.lines.map(([l, v, n]) => `<tr><td>${l}</td><td class="r mono">− ${fmt(v)}</td><td class="nn">${n}</td></tr>`).join('')}<tr class="tot"><td>Net income / yr</td><td class="r mono ok">${fmt(nc.net)}</td><td></td></tr></table>`;
      $('[data-netsum]', el).innerHTML = `<div class="lbl">Est. net yield</div><div class="big ok mono">${pct(nc.net / pr)}</div><div class="lbl">${fmt(nc.net)} MAD / yr · ${fmt(nc.net / 12)} MAD / month</div>
        <div class="netbar"><i style="width:${Math.max(0, nc.net / inc * 100).toFixed(0)}%"></i></div><div class="nn">${Math.round(nc.net / inc * 100)}% of income stays after costs · gross ${pct(inc / pr)}</div>`;
    }
    const sc = charts['sc_' + p.key];
    if (calcOnly && sc) { sc.setOption({ series: [{}, { data: [[st.adr, st.occ, inc]] }] }); const bc = charts['bar_' + p.key]; if (bc && st.sort === 'revenue') bc.setOption({ series: [{ markLine: markLine(inc) }] }); return; }
    // bar chart
    let cs = all.filter((c) => st.filter === 'all' || (st.filter === 'top' ? isTop(c) : hasSea(c))).sort((a, b) => b[st.sort] - a[st.sort]);
    const val = (c) => (st.sort === 'revenue' ? c.revenue : st.sort === 'occ' ? c.occ : c.adr);
    const bc = chart('bar_' + p.key, { grid: { left: 104, right: 56, top: 26, bottom: 24 }, tooltip: { ...tip, formatter: (d) => { const c = cs[cs.length - 1 - d.dataIndex]; return `<b>${esc(c.title)}</b><br>${fmt(c.revenue)} MAD / yr · ${c.occ.toFixed(0)}% · ${fmt(c.adr)} MAD / night`; } },
      xAxis: { type: 'value', ...axisCommon, axisLabel: { ...axisCommon.axisLabel, formatter: (v) => (st.sort === 'occ' ? v + '%' : k(v)) }, max: st.sort === 'occ' ? 100 : null },
      yAxis: { type: 'category', data: cs.map((c) => c.short || c.title).reverse(), ...axisCommon, axisLabel: { color: C.green, fontSize: 12.5 } },
      series: [{ type: 'bar', barWidth: 20, data: cs.slice().reverse().map((c) => ({ value: val(c), itemStyle: { color: isTop(c) ? C.ok : C.sage, borderRadius: [0, 4, 4, 0] } })),
        label: { show: true, position: 'right', fontFamily: 'DM Mono', color: C.green, formatter: (d) => (st.sort === 'occ' ? d.value.toFixed(0) + '%' : st.sort === 'revenue' ? k(d.value) : fmt(d.value)) },
        markLine: st.sort === 'revenue' ? markLine(inc) : undefined }] });
    bc && bc.off('click'); bc && bc.on('click', (d) => { const c = cs[cs.length - 1 - d.dataIndex]; const r = $(`[data-row="${c.rank}"]`, el); if (r) { r.scrollIntoView({ behavior: 'smooth', block: 'center' }); r.classList.add('flash'); setTimeout(() => r.classList.remove('flash'), 1200); } });
    // scatter
    const maxRev = Math.max(...all.map((c) => c.revenue));
    const adrs = all.map((c) => c.adr), xLo = Math.min(...adrs) * 0.75, xHi = Math.max(...adrs) * 1.25;
    chart('sc_' + p.key, { grid: { left: 50, right: 24, top: 16, bottom: 40 }, tooltip: { ...tip, formatter: (d) => d.seriesIndex === 1 ? `Your scenario<br>${fmt(d.value[0])} MAD · ${d.value[1]}% → ${fmt(d.value[2])} MAD / yr` : `<b>${esc(d.data.name)}</b><br>${fmt(d.value[0])} MAD / night · ${d.value[1].toFixed(0)}%<br>${fmt(d.value[2])} MAD / yr` },
      xAxis: { type: 'value', name: 'MAD / night', nameLocation: 'middle', nameGap: 26, nameTextStyle: { color: C.muted, fontSize: 11 }, ...axisCommon, min: (v) => Math.max(0, Math.floor(Math.min(v.min, xLo) / 100) * 100), max: (v) => Math.ceil(Math.max(v.max, xHi) / 100) * 100 },
      yAxis: { type: 'value', min: 0, max: 100, ...axisCommon, axisLabel: { ...axisCommon.axisLabel, formatter: '{value}%' } },
      series: [{ type: 'scatter', data: all.map((c) => ({ name: c.short || c.title, value: [c.adr, c.occ, c.revenue], itemStyle: { color: isTop(c) ? C.ok : C.sage, opacity: 0.9 } })), symbolSize: (v) => 16 + 34 * Math.sqrt(v[2] / maxRev),
        label: { show: true, position: 'top', formatter: (d) => { const sv = all.find((c) => (c.short || c.title) === d.name)?.sea; return d.name + ({ full: ' · sea view', partial: ' · partial sea', none: ' · no sea view' }[sv] || ''); }, color: C.green, fontSize: 11 },
        markArea: { silent: true, itemStyle: { color: 'rgba(47,95,42,0.06)' }, data: [[{ yAxis: TOP }, { yAxis: 100 }]], label: { show: true, position: 'insideTopLeft', formatter: `${TOP}%+ booked`, color: C.ok, fontSize: 11 } } },
        { type: 'scatter', symbol: 'diamond', symbolSize: 16, itemStyle: { color: C.accent }, data: [[st.adr, st.occ, inc]], z: 5 }] });
    // monthly
    const withM = all.filter((c) => c.monthly);
    const mk = st.metric, mlab = { occ: (v) => v + '%', rev: (v) => k(v), adr: (v) => fmt(v) }[mk];
    chart('mo_' + p.key, { color: C.line, grid: { left: 50, right: 16, top: 34, bottom: 28 }, tooltip: { ...tip, trigger: 'axis', valueFormatter: (v) => (v == null ? '—' : mk === 'occ' ? v + '%' : fmt(v) + ' MAD') },
      legend: { top: 0, icon: 'roundRect', itemWidth: 12, itemHeight: 4, textStyle: { color: C.green, fontSize: 11.5 } },
      xAxis: { type: 'category', data: D.months, ...axisCommon, boundaryGap: false }, yAxis: { type: 'value', ...axisCommon, axisLabel: { ...axisCommon.axisLabel, formatter: mlab }, max: mk === 'occ' ? 100 : null },
      series: withM.map((c) => ({ name: c.short || c.title, type: 'line', smooth: true, symbol: 'circle', symbolSize: 5, lineStyle: { width: 2.5 }, data: c.monthly[mk] })) });
    // rows
    const mx = { rev: Math.max(...all.map((c) => c.revenue)), adr: Math.max(...all.map((c) => c.adr)) };
    const rowsCs = cs.slice().sort((a, b) => rk(p, a) - rk(p, b));
    $('[data-rows]', el).innerHTML = rowsCs.map((c) => `<div class="row" data-row="${c.rank}" tabindex="0"><div class="th"><img src="${c.img}" alt="" /><span class="pc">${c.gallery && c.gallery.n > 1 ? c.gallery.n + ' photos' : 'details'}</span></div>
      <div class="rt"><div class="rname">${esc(c.title)}</div><div class="rmeta">${c.beds} bed · ${c.baths} bath · ${c.guests} guests${c.rating ? ` · ★ ${c.rating.toFixed(1)} (${c.reviews})` : ''}${isTop(c) ? ' · <span class="badge">well-managed</span>' : ''}${SEA[c.sea] ? ' · ' + seaBadge(c) : ''}</div>${c.note ? `<div class="rnote">${esc(c.note)}</div>` : ''}${c.url ? `<a class="plink print-only" href="${esc(c.url)}">${esc(c.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\?.*$/, ''))} ↗</a>` : ''}</div>
      <div class="ms"><div class="m"><span>Income</span><b class="mono ok">${k(c.revenue)}</b><i style="width:${c.revenue / mx.rev * 100}%" class="okb"></i></div>
      <div class="m"><span>Occupancy</span><b class="mono">${c.occ.toFixed(0)}%</b><i style="width:${c.occ}%"></i></div>
      <div class="m"><span>Rate</span><b class="mono">${c.adrApprox ? '≈' : ''}${fmt(c.adr)}</b><i style="width:${c.adr / mx.adr * 100}%" class="gb"></i></div>
      <div class="m y"><span>Yield</span><b class="mono acc">${pr ? pct(c.revenue / pr) : '—'}</b></div></div>
      ${c.url ? `<a class="btn accent" href="${esc(c.url)}" target="_blank" rel="noopener">Airbnb ↗</a>` : '<span></span>'}</div>`).join('');
    const rowsEl = $('[data-rows]', el), pick = (e) => { if (e.target.closest('a')) return; const r = e.target.closest('[data-row]'); if (r) openListing(p, all.find((c) => String(c.rank) === r.dataset.row), pr); };
    rowsEl.onclick = pick; rowsEl.onkeydown = (e) => { if (e.key === 'Enter') pick(e); };
  }
  // ---------- listing detail ----------
  let LM = null, LI = { imgs: [], i: 0 };
  const showImg = (i) => {
    const n = LI.imgs.length; if (!n) return; LI.i = (i + n) % n;
    $('#listing .lmain img').src = LI.imgs[LI.i]; $('#listing .lcount').textContent = n > 1 ? `${LI.i + 1} / ${n}` : '';
    $$('#listing .lthumbs img').forEach((t, j) => t.classList.toggle('on', j === LI.i));
    $('#listing .lthumbs img.on')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  };
  async function openListing(p, c, pr) {
    if (!c) return;
    const box = $('#listing'), info = $('#listing .linfo');
    LI = { imgs: [c.img], i: 0 }; $('#listing .lthumbs').innerHTML = ''; $('#listing').classList.toggle('one', true); showImg(0);
    const d = c.lat && c.lon ? 1 : null;
    info.innerHTML = `<div class="tag">${esc(p.name)} · comparable listing</div><h3>${esc(c.title)}</h3>
      <div class="rmeta">${c.beds} bed · ${c.baths} bath · ${c.guests} guests${c.rating ? ` · ★ ${c.rating.toFixed(1)} (${c.reviews})` : ''}</div>
      <div class="lbadges">${isTop(c) ? '<span class="badge">well-managed</span>' : ''}${seaBadge(c)}</div>
      ${c.note ? `<p class="rnote">${esc(c.note)}</p>` : ''}
      <div class="lnums"><div><span>Income / yr</span><b class="mono ok">${fmt(c.revenue)}</b></div><div><span>Occupancy</span><b class="mono">${c.occ.toFixed(0)}%</b></div>
        <div><span>Nightly rate</span><b class="mono">${c.adrApprox ? '≈' : ''}${fmt(c.adr)}</b></div><div><span>Gross yield</span><b class="mono acc">${pr ? pct(c.revenue / pr) : '—'}</b></div></div>
      ${d != null ? `<div id="lmap"></div><div class="ldist"><span class="dot-area"></span> Approximate area, as Airbnb shows it before booking</div>` : ''}
      ${c.url ? `<a class="btn accent" href="${esc(c.url)}" target="_blank" rel="noopener">View on Airbnb ↗</a>` : ''}`;
    box.classList.remove('hidden'); document.body.classList.add('noscroll'); $('#listing .lclose').focus();
    if (LM) { LM.remove(); LM = null; }
    if (d != null && window.maplibregl) {
      LM = new maplibregl.Map({ container: 'lmap', attributionControl: false, cooperativeGestures: true,
        style: { version: 8, sources: { esri: { type: 'raster', tileSize: 256, tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'] } }, layers: [{ id: 'esri', type: 'raster', source: 'esri' }] },
        bounds: [[Math.min(p.lon, c.lon) - 0.003, Math.min(p.lat, c.lat) - 0.0025], [Math.max(p.lon, c.lon) + 0.003, Math.max(p.lat, c.lat) + 0.0025]], fitBoundsOptions: { padding: 30, maxZoom: 16 } });
      LM.addControl(new maplibregl.AttributionControl({ compact: true, customAttribution: 'Esri, © OpenStreetMap contributors' }));
      const pm = document.createElement('div'); pm.className = 'mk'; pm.textContent = p.name; new maplibregl.Marker({ element: pm }).setLngLat([p.lon, p.lat]).addTo(LM);
      const R = 200, ring = Array.from({ length: 49 }, (_, i) => { const t = (i / 48) * 2 * Math.PI; return [c.lon + (R * Math.cos(t)) / (111320 * Math.cos(c.lat * Math.PI / 180)), c.lat + (R * Math.sin(t)) / 110540]; });
      LM.on('load', () => {
        LM.addSource('area', { type: 'geojson', data: { type: 'Feature', geometry: { type: 'Polygon', coordinates: [ring] } } });
        LM.addLayer({ id: 'area-fill', type: 'fill', source: 'area', paint: { 'fill-color': '#2f5f2a', 'fill-opacity': 0.18 } });
        LM.addLayer({ id: 'area-line', type: 'line', source: 'area', paint: { 'line-color': '#2f5f2a', 'line-width': 1.5 } });
      });
    }
    const imgs = await loadGallery(c);
    if ($('#listing').classList.contains('hidden')) return;
    LI.imgs = imgs.length ? imgs : [c.img]; $('#listing').classList.toggle('one', LI.imgs.length < 2);
    $('#listing .lthumbs').innerHTML = LI.imgs.length > 1 ? LI.imgs.map((s2, j) => `<img src="${s2}" alt="" data-j="${j}" />`).join('') : '';
    showImg(0);
  }
  function closeListing() { $('#listing').classList.add('hidden'); document.body.classList.remove('noscroll'); if (LM) { LM.remove(); LM = null; } }
  function initListing() {
    const box = $('#listing');
    box.addEventListener('click', (e) => {
      if (e.target === box || e.target.closest('.lclose')) return closeListing();
      if (e.target.closest('.lnav.prev')) return showImg(LI.i - 1);
      if (e.target.closest('.lnav.next') || e.target.closest('.lmain img')) return showImg(LI.i + 1);
      const t = e.target.closest('.lthumbs img'); if (t) showImg(+t.dataset.j);
    });
    addEventListener('keydown', (e) => { if (box.classList.contains('hidden')) return; if (e.key === 'Escape') closeListing(); if (e.key === 'ArrowLeft') showImg(LI.i - 1); if (e.key === 'ArrowRight') showImg(LI.i + 1); });
    let x0 = null; const m = $('#listing .lmain');
    m.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    m.addEventListener('touchend', (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) showImg(LI.i + (dx < 0 ? 1 : -1)); x0 = null; });
  }

  const markLine = (inc) => ({ symbol: 'none', silent: true, lineStyle: { color: C.accent, type: 'dashed', width: 1.5 }, label: { formatter: 'you: ' + k(inc), color: C.accent, fontFamily: 'DM Mono', fontSize: 11 }, data: [{ xAxis: inc }] });

  function renderCosts() {
    const X = D.costs, base = X.lines.reduce((s, l) => s + l[1], 0);
    const tot = (c) => Math.round(((c.notaryAllIn || base) + c.agency) * 2) / 2;
    const card = (c, id) => `<div class="panel cost"><div class="tag">${esc(c.title)}</div><div class="big acc mono">±${tot(c)}%</div><div class="lbl">on top of the price${c.notaryAllIn ? ` · <span class="disc">notary, registration &amp; land registry all-in ${c.notaryAllIn}%</span> <s>±${c.notaryWas}%</s> <span class="dtag">AAFER discount</span> + agency ${c.agency}%` : ''}</div>
      <div class="chart" id="${id}" style="height:120px"></div><ol>${c.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div>`;
    $('[data-panel="costs"]').innerHTML = `<div class="grid2">${card(X.offplan, 'costOff')}${card(X.ready, 'costReady')}</div>`;
  }
  function drawCosts() {
    const X = D.costs;
    [['costOff', X.offplan], ['costReady', X.ready]].forEach(([id, c]) => {
      const parts = c.notaryAllIn ? [['Notary, registration & land registry (all-in, AAFER discount)', c.notaryAllIn], ['Agency fee', c.agency]] : [...X.lines, ['Agency fee', c.agency]];
      chart(id, { color: c.notaryAllIn ? ['#3d8b3d', C.accent] : [C.green, C.mid, C.gold, C.sage, C.accent], tooltip: { ...tip, formatter: (d) => `${d.seriesName}: ${d.value}%` }, legend: { bottom: 0, textStyle: { fontSize: 11, color: C.muted }, itemWidth: 10, itemHeight: 10 },
        grid: { left: 0, right: 0, top: 10, bottom: 40 }, xAxis: { type: 'value', show: false, max: 10 }, yAxis: { type: 'category', show: false, data: [''] },
        series: parts.map(([n, v]) => ({ name: n, type: 'bar', stack: 's', barWidth: 26, data: [v], label: { show: v >= 1, formatter: v + '%', color: '#fff', fontFamily: 'DM Mono', fontSize: 11 } })) });
    });
  }
  function renderMethod() {
    $('[data-panel="method"]').innerHTML = `<div class="defs">
      <div class="def"><b>Nightly rate</b><span>Average price per booked night.</span></div><div class="def"><b>Occupancy</b><span>Share of nights booked.</span></div>
      <div class="def"><b>Income / yr</b><span>Estimate for a full year.</span></div><div class="def"><b>Gross yield</b><span>Income ÷ price, before costs.</span></div>
      <div class="def"><b>Well-managed</b><span>Listings booked ${TOP}%+ of nights.</span></div><div class="def"><b>Overview averages</b><span>Average of the listings booked ${ACTIVE}%+ of nights, same rule for every project. With 1- and 2-bed apartments: the average of both.</span></div><div class="def"><b>By month</b><span>Dec 2025 – Nov 2026, approximate.</span></div>
      <div class="def"><b>Est. net yield</b><span>Income minus running costs, ÷ price; before income tax. Assumed: Airbnb fee ${D.net ? D.net.platformPct : 3}%, co-host ${D.net ? D.net.mgmtDefault : 15}%, cleaning ${D.net ? D.net.cleaningPct : 4}%, maintenance ${D.net ? D.net.maintenancePct : 2}%, utilities, service charges, insurance and local taxes.</span></div><div class="def"><b>Comparables</b><span>Same street or a few minutes’ walk, same bedrooms, active 12 months.</span></div><div class="def"><b>Sources</b><span>Comparable listings on Airbnb · AAFER Immobilier, Dec 2026. Not guaranteed.</span></div></div>`;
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
    P.forEach((p) => { const el = document.createElement('div'); el.className = 'mk'; el.textContent = p.name; new maplibregl.Marker({ element: el }).setLngLat([p.lon, p.lat]).addTo(map); });
  }

  // ---------- gate ----------
  async function boot() {
    const err = $('#gateErr'), form = $('#gateForm');
    // the submit handler is in place before anything loads: pressing Enter early never reloads the page
    let open = null, busy = false;
    form.addEventListener('submit', async (e) => {
      e.preventDefault(); if (busy || !open) return;
      busy = true; err.textContent = 'Opening…';
      try { await open($('#gatePw').value); } finally { busy = false; }
    });
    if (!sid) { err.textContent = 'This link is incomplete. Please use the link you received.'; $('#gateForm button').disabled = true; return; }
    const envP = fetch(`data/${sid}.json`, { cache: 'no-store' }).then((r) => { if (!r.ok) throw 0; return r.json(); });
    open = async (code, silent) => {
      let env;
      try { env = await envP; } catch { err.textContent = 'This selection could not be found.'; $('#gateForm button').disabled = true; return; }
      try {
        KEY = await deriveKey(env, code); D = await openEnv(KEY, env);
        try { sessionStorage.setItem(STORE, code); } catch { /* private mode */ }
        err.textContent = ''; $('#gate').classList.add('hidden'); $('#app').classList.remove('hidden'); render();
      } catch (e) { if (!silent) err.textContent = 'That access code is not correct.'; if (D) console.error(e); }
    };
    envP.catch(() => { err.textContent = 'This selection could not be found.'; $('#gateForm button').disabled = true; });
    let saved = null; try { saved = sessionStorage.getItem(STORE); } catch { /* */ }
    if (saved) { busy = true; try { await open(saved, true); } finally { busy = false; } }
  }
  boot();
})();
