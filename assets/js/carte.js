(() => {
  const D = window.AN_CARTE, root = document.querySelector('[data-carte]');
  if (!D || !root) return;
  const q = (s) => root.querySelector(s);
  const vue = q('[data-carte-vue]'), plan = q('[data-carte-plan]'), info = q('[data-carte-info]');
  const liste = q('[data-carte-liste]'), filtres = q('[data-carte-filtres]');
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TITRE = { tribunal: 'Los Santos County Courthouse', lsu: 'Los Santos Underground', fleeca: 'Fleeca Bank', t247: '24/7 Supermarket',
    ltd: 'LTD Gasoline', suburban: 'SubUrban Court', ponsonbys: 'Maison Ponsonbys' };
  const ETIQ = { tribunal: 'Tribunal · nouveau', lsu: 'Base secrète' };
  const CATS = [['tout', 'Tout'], ['tribunal', 'Tribunal'], ['lsu', 'Base secrète'], ['fleeca', 'Fleeca'], ['t247', '24/7'],
    ['ltd', 'LTD'], ['suburban', 'SubUrban'], ['ponsonbys', 'Ponsonbys']];
  let cat = 'tout', actif = -1;
  const ouvrir = (l, el) => window.anOuvrir && window.anOuvrir(l.pj, el);

  
  const pts = D.lieux.map((l, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'carte__pt' + (l.pj === 'tribunal' ? ' is-new' : '');
    b.innerHTML = '<i class="carte__pt-t"></i><i class="carte__pt-p"></i>';
    b.style.left = l.x + '%'; b.style.top = l.y + '%';
    b.setAttribute('aria-label', `${l.n}, ${l.l} : ouvrir la fiche`);
    b.addEventListener('pointerenter', () => montrer(i));
    b.addEventListener('focus', () => montrer(i));
    b.addEventListener('click', (e) => { if (glisse) { e.preventDefault(); return; } ouvrir(l, b); });
    b.style.zIndex = String(Math.round(l.y * 10));
    plan.appendChild(b); return b;
  });

  
  CATS.forEach(([k, t]) => {
    const n = k === 'tout' ? D.lieux.length : D.lieux.filter((l) => l.pj === k).length;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'carte__f lab'; b.dataset.cat = k;
    b.setAttribute('aria-pressed', k === cat ? 'true' : 'false');
    b.innerHTML = `${t} <span class="num">${n}</span>`;
    b.addEventListener('click', () => { cat = k; appliquer(); });
    filtres.appendChild(b);
  });

  function appliquer() {
    filtres.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.cat === cat ? 'true' : 'false'));
    const vis = [];
    D.lieux.forEach((l, i) => {
      const on = cat === 'tout' || l.pj === cat;
      pts[i].classList.toggle('is-off', !on); pts[i].tabIndex = on ? 0 : -1;
      if (on) vis.push(i);
    });
    liste.innerHTML = '';
    vis.forEach((i) => {
      const l = D.lieux[i], li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.dataset.i = i;
      b.innerHTML = `<span class="carte__ln">${l.n}</span><span class="carte__ll">${l.l}</span>`;
      b.addEventListener('pointerenter', () => montrer(i));
      b.addEventListener('focus', () => montrer(i));
      b.addEventListener('click', () => ouvrir(l, b));
      li.appendChild(b); liste.appendChild(li);
    });
    if (!vis.includes(actif)) montrer(vis[0]);
    else montrer(actif);
  }

  function montrer(i) {
    if (i == null || i < 0) return;
    actif = i; const l = D.lieux[i];
    pts.forEach((p, k) => p.classList.toggle('is-on', k === i));
    liste.querySelectorAll('button').forEach((b) => b.classList.toggle('is-on', +b.dataset.i === i));
    info.innerHTML = `<span class="lab">${ETIQ[l.pj] || TITRE[l.pj]}</span><span class="carte__it">${l.n}</span><span class="carte__il">${l.l}</span>`
      + `<button type="button" class="lnk carte__io">Ouvrir la fiche</button>`;
    info.querySelector('button').addEventListener('click', (e) => ouvrir(l, e.currentTarget));
  }

  
  const ZMAX = 5;
  const v = { z: 1, tx: 0, ty: 0 };
  let prise = false;
  const aide = root.querySelector('[data-carte-aide]');
  function tailles() {
    const W = vue.clientWidth, H = vue.clientHeight;
    let ph = H, pw = H * D.ratio;
    if (pw > W) { pw = W; ph = W / D.ratio; }
    return { W, H, pw, ph };
  }
  function borne(t, plein, taille) { return taille <= plein ? (plein - taille) / 2 : Math.min(0, Math.max(plein - taille, t)); }
  function poser(anim) {
    const { W, H, pw, ph } = tailles();
    plan.style.width = pw + 'px'; plan.style.height = ph + 'px';
    v.tx = borne(v.tx, W, v.z * pw); v.ty = borne(v.ty, H, v.z * ph);
    plan.classList.toggle('is-anim', !!anim && !reduit);
    plan.style.transform = `translate(${v.tx}px, ${v.ty}px) scale(${v.z})`;
    plan.style.setProperty('--z', v.z);
    vue.classList.toggle('is-zoom', v.z > 1.01);
  }
  function centrer(z, cx, cy, anim) {
    const { W, H, pw, ph } = tailles();
    v.z = Math.min(ZMAX, Math.max(1, z)); v.tx = W / 2 - v.z * cx * pw; v.ty = H / 2 - v.z * cy * ph; poser(anim);
  }
  function zoomerEn(f, px, py, anim) {
    const nz = Math.min(ZMAX, Math.max(1, v.z * f)); if (nz === v.z) return;
    v.tx = px - (px - v.tx) * (nz / v.z); v.ty = py - (py - v.ty) * (nz / v.z); v.z = nz; poser(anim);
    marquer(null);
  }
  function marquer(mode) {
    root.querySelectorAll('[data-zoom]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.zoom === mode ? 'true' : 'false'));
  }
  const ILE = { x0: 0.25, x1: 0.80, y0: 0.06, y1: 0.97 };
  function vueNommee(mode, anim) {
    if (mode === 'ville') {
      const c = D.ville, { W, H, pw, ph } = tailles();
      const z = Math.min(W / ((c.x1 - c.x0) / 100 * pw), H / ((c.y1 - c.y0) / 100 * ph)) * 0.92;
      centrer(z, (c.x0 + c.x1) / 200, (c.y0 + c.y1) / 200, true);
    } else {
      const c = ILE, { W, H, pw, ph } = tailles();
      centrer(Math.min(W / ((c.x1 - c.x0) * pw), H / ((c.y1 - c.y0) * ph)) * 0.95, (c.x0 + c.x1) / 2, (c.y0 + c.y1) / 2, anim !== false);
    }
    marquer(mode);
  }
  root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { prise = true; vueNommee(b.dataset.zoom); }));
  root.querySelectorAll('[data-zpm]').forEach((b) => b.addEventListener('click', () => {
    prise = true; const { W, H } = tailles(); zoomerEn(b.dataset.zpm === '1' ? 1.6 : 1 / 1.6, W / 2, H / 2, true);
  }));
  const local = (e) => { const r = vue.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

  vue.addEventListener('wheel', (e) => {
    if (!prise && !e.ctrlKey && !e.metaKey) { aide.classList.add('is-flash'); clearTimeout(aide._t); aide._t = setTimeout(() => aide.classList.remove('is-flash'), 1400); return; }
    e.preventDefault(); const [x, y] = local(e);
    zoomerEn(Math.exp(-Math.max(-120, Math.min(120, e.deltaY)) * 0.0022), x, y, false);
  }, { passive: false });
  vue.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') prise = false; });
  vue.addEventListener('dblclick', (e) => { prise = true; const [x, y] = local(e); zoomerEn(2, x, y, true); });

  const doigts = new Map(); let glisse = false, dep = null, pince = null;
  vue.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    prise = true; doigts.set(e.pointerId, [e.clientX, e.clientY]);
    if (doigts.size === 2) {
      const [a, b] = [...doigts.values()];
      pince = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: v.z }; dep = null;
    } else { dep = { x: e.clientX, y: e.clientY, tx: v.tx, ty: v.ty }; glisse = false; }
  });
  addEventListener('pointermove', (e) => {
    if (!doigts.has(e.pointerId)) return;
    doigts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pince && doigts.size === 2) {
      const [a, b] = [...doigts.values()], r = vue.getBoundingClientRect();
      const d = Math.hypot(a[0] - b[0], a[1] - b[1]), mx = (a[0] + b[0]) / 2 - r.left, my = (a[1] + b[1]) / 2 - r.top;
      zoomerEn((pince.z * d / pince.d) / v.z, mx, my, false); glisse = true; return;
    }
    if (!dep || v.z <= 1.01) return;
    const dx = e.clientX - dep.x, dy = e.clientY - dep.y;
    if (!glisse && Math.hypot(dx, dy) < 6) return;
    if (!glisse) { glisse = true; vue.classList.add('is-drag'); }
    v.tx = dep.tx + dx; v.ty = dep.ty + dy; poser(false); marquer(null);
  });
  const fin = (e) => {
    if (!doigts.has(e.pointerId)) return;
    doigts.delete(e.pointerId);
    if (doigts.size < 2) pince = null;
    if (doigts.size === 0) { dep = null; vue.classList.remove('is-drag'); setTimeout(() => { glisse = false; }, 0); }
  };
  addEventListener('pointerup', fin); addEventListener('pointercancel', fin);

  let largeur = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== largeur) { largeur = innerWidth; vueNommee('etat', false); } else poser(false); });
  vue.addEventListener('keydown', (e) => {
    const { W, H } = tailles();
    if (e.key === '+' || e.key === '=') zoomerEn(1.4, W / 2, H / 2, true);
    else if (e.key === '-') zoomerEn(1 / 1.4, W / 2, H / 2, true);
  });
  const img = plan.querySelector('img');
  vueNommee('etat', false);
  appliquer();
  montrer(0);
})();
