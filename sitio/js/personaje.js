/* Personaje y paleta a gusto de quien visita: se guarda solo en su navegador.
   Corre antes que app.js, así la página arranca ya con el dibujo elegido. */
{
  const $ = (i) => document.getElementById(i);
  const CLAVE = 'milagroslee:look';
  // cada paleta junta el fondo con la ropa, el libro, el color de acento y los fondos de Mis números
  // pu: los cuatro colores de los puntitos del dibujo (sin negro)
  const PALETAS = [
    {
      id: 'chicle',
      n: 'Chicle',
      fo: '#ffc9e2',
      ro: '#f468bb',
      li: '#f5822f',
      pat: '#fab80b',
      fl: '#6b62a3',
      ac: '#ef2790',
      pa: '#fab80b',
      pu: ['#ee218f', '#f3be25', '#8a6fe0', '#ff8a5c'],
    },
    {
      id: 'lavanda',
      n: 'Lavanda',
      fo: '#e3d1f2',
      ro: '#f3be25',
      li: '#e4574a',
      pat: '#6d5fd0',
      fl: '#7d6bd1',
      ac: '#6d5fd0',
      pa: '#626abc',
      pu: ['#6d5fd0', '#f3be25', '#f08ab8', '#4fb39a'],
      caps: ['#efe4fa', '#fdedb6', '#e3d1f2', '#fbe3c4', '#e7e0f8', '#f6edfb', '#ecdcf4'],
      fin: '#d8c9ef',
    },
    {
      id: 'durazno',
      n: 'Durazno',
      fo: '#ffd3b8',
      ro: '#4fb39a',
      li: '#e4574a',
      pat: '#fab80b',
      fl: '#d4604e',
      ac: '#e4574a',
      pa: '#fab80b',
      pu: ['#e4574a', '#f3be25', '#8a6fe0', '#3f9f86'],
      caps: ['#ffe6d6', '#d8f0e6', '#ffd9c4', '#fdedb6', '#e3f3ec', '#ffeee4', '#ffdcc9'],
      fin: '#bfe6d6',
    },
    {
      id: 'azul',
      n: 'Azul',
      fo: '#fbe6a6',
      ro: '#4b8fe0',
      li: '#e4574a',
      pat: '#fab80b',
      fl: '#4c82d2',
      ac: '#3f7fd8',
      pa: '#fab80b',
      pu: ['#4b8fe0', '#e4574a', '#8a6fe0', '#f3be25'],
      caps: ['#fdf0c4', '#dce9fa', '#fbe6a6', '#e6effb', '#fff5d6', '#d6e5f8', '#fcecb8'],
      fin: '#c9dcf6',
    },
  ];
  // pone los colores de una paleta en la página (o los saca, para volver al original)
  function ponerPaleta(r, q) {
    const v = q
      ? {
          '--pink': q.fo,
          '--ropa': q.ro,
          '--libro': q.li,
          '--patron': q.pat,
          '--acento': q.ac,
          '--flecha': q.fl,
          '--pant': q.pa,
          ...Object.fromEntries(q.pu.map((c, i) => ['--pu' + i, c])),
          ...Object.fromEntries((q.caps || []).map((c, i) => ['--c' + i, c])),
          ...(q.fin ? { '--cfin': q.fin } : {}),
        }
      : {};
    [
      '--pink',
      '--ropa',
      '--libro',
      '--patron',
      '--acento',
      '--flecha',
      '--pant',
      '--pu0',
      '--pu1',
      '--pu2',
      '--pu3',
      '--cfin',
      ...[0, 1, 2, 3, 4, 5, 6].map((i) => '--c' + i),
    ].forEach((k) => (k in v ? r.setProperty(k, v[k]) : r.removeProperty(k)));
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', q ? q.fo : '#ffc9e2');
  }
  // piel: [base, sombra, rubor]; pelo: [principal, reflejo]
  const PIELES = [
    { n: 'Muy clara', c: ['#fde0d3', '#f2bcab', '#f2a09c'] },
    { n: 'Clara', c: ['#f5b0a8', '#e89b94', '#e8737c'] },
    { n: 'Morena', c: ['#d6977c', '#c07e66', '#d86f6c'] },
    { n: 'Oscura', c: ['#6e4234', '#5b362b', '#93484a'] },
  ];
  const PELOS = [
    { n: 'Rubio', c: ['#f2c062', '#e0aa45'] },
    { n: 'Colorado', c: ['#d9643a', '#c4532c'] },
    { n: 'Castaño claro', c: ['#93582e', '#7f4b26'] },
    { n: 'Oscuro', c: ['#211a3d', '#1f193a'] },
  ];
  // dónde queda la cara de cada dibujo, para la burbuja y la frase
  const CARA = {
    chica: { bx: 0.61, by: 0.05, fy: 0.24, fx: 0.5, r: 1268.54 / 955.49 },
    chico: { bx: 0.605, by: 0.05, fy: 0.22, fx: 0.55, r: 964.54 / 730.87 },
    c: { bx: 0.43, by: 0.07, fy: 0.2, fx: 0.367, r: 1268.54 / 955.49, av: 0.6, dx: -0.1 },
    d: { bx: 0.675, by: 0.078, fy: 0.208, fx: 0.598, r: 1268.54 / 955.49, av: 0.6, dx: 0.12 },
  };
  const OPCIONES = [
    ['chica', 'A'],
    ['chico', 'B'],
    ['c', 'C'],
    ['d', 'D'],
  ];
  const lee = () => {
    try {
      return JSON.parse(localStorage.getItem(CLAVE) || 'null') || {};
    } catch {
      return {};
    }
  };
  const guarda = (v) => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(v));
    } catch {}
  };

  /* ---------- marcar las partes de cada dibujo ---------- */
  const portada = document.querySelector('.portada .chica');
  const dibujos = {
    chica: portada,
    chico: $('tchico').content.querySelector('svg'),
    c: $('tc').content.querySelector('svg'),
    d: $('td').content.querySelector('svg'),
  };
  // anteojos de A oscuros, como los de los otros tres
  portada.querySelectorAll('.cab [stroke="#ffffff"]').forEach((x) => x.setAttribute('stroke', '#211a3d'));
  const ROL = {
    '#ee218f': 0,
    '#ef2790': 0,
    '#f3be25': 1,
    '#fabb19': 1,
    '#211a3d': 2,
    '#23193c': 2,
    '#626abc': 3,
    '#616abc': 3,
  };
  const CUERPO = {
    chica: {
      '#f497a2': 'p0',
      '#e7909c': 'p1',
      '#e28493': 'p1',
      '#e27b8b': 'p1',
      '#e3647a': 'ru',
      '#211a3d': 'pe',
      '#1f193a': 'pe2',
    },
    chico: {
      '#f794a5': 'p0',
      '#f795a7': 'p0',
      '#f791a3': 'p0',
      '#f68d9f': 'p1',
      '#f5788d': 'p1',
      '#f46a85': 'ru',
      '#23193c': 'pe',
    },
    c: { '#f497a2': 'p0', '#e27b8b': 'p1', '#e3647a': 'ru', '#211a3d': 'pe' },
    d: { '#f497a2': 'p0', '#e27b8b': 'p1', '#e3647a': 'ru', '#211a3d': 'pe' },
  };
  // la sombra oscura del cuello tiene el mismo color que el pelo: queda oscura siempre
  const SOMBRA_CUELLO = { chica: [4], chico: [1] };
  // el libro que sostiene cada personaje toma el color de libro de la paleta
  const LIBRO = {
    chica: { '#f3be25': 'lb' },
    chico: { '#f9ae11': 'lb', '#fbc64f': 'lb3' },
    c: { '#fab80b': 'lb', '#e8a011': 'lb2' },
    d: { '#526bbd': 'lb', '#3d5db4': 'lb2' },
  };
  for (const [k, svg] of Object.entries(dibujos)) {
    svg.dataset.p = k;
    // los colores de los puntitos se reparten mezclados, sin dos iguales seguidos
    svg
      .querySelectorAll('.fo .pu')
      .forEach((g, i) =>
        g
          .querySelectorAll('path')
          .forEach((x) => (x.dataset.pu = [0, 1, 2, 3, 1, 3, 0, 2, 3, 0, 2, 1][i % 12])),
      );
    let n = 0;
    svg.querySelectorAll('.cu path[fill]').forEach((x) => {
      if (x.closest('.ojo')) return;
      const lb = x.closest('.lee') && LIBRO[k][(x.getAttribute('fill') || '').toLowerCase()];
      if (lb) return void (x.dataset.t = lb);
      // pantalón de D: puede cambiar para no quedar del mismo color que la remera
      if (k == 'd' && !x.classList.contains('pat') && !x.closest('.lee')) {
        const pa = { '#fab80b': 'pa0', '#e8a011': 'pa1' }[(x.getAttribute('fill') || '').toLowerCase()];
        if (pa) return void (x.dataset.t = pa);
      }
      const r = CUERPO[k][(x.getAttribute('fill') || '').toLowerCase()];
      if (!r) return;
      if (r.startsWith('pe') && k != 'chica' && !x.closest('.cab')) return;
      if (r.startsWith('pe') && (SOMBRA_CUELLO[k] || []).includes(n++)) return;
      x.dataset.t = r;
    });
  }
  const original = { ...dibujos, chica: portada.cloneNode(true) };
  const quien = (p) => (original[p] ? p : 'chica');

  /* ---------- aplicar ---------- */
  function aplicar(cfg) {
    const r = document.documentElement.style;
    ponerPaleta(
      r,
      PALETAS.find((x) => x.id == cfg.pa),
    );
    const pi = PIELES[cfg.pi];
    if (pi) ['p0', 'p1', 'ru'].forEach((t, i) => r.setProperty('--' + t, pi.c[i]));
    else ['--p0', '--p1', '--ru'].forEach((v) => r.removeProperty(v));
    const pe = PELOS[cfg.pe];
    if (pe) {
      r.setProperty('--pe', pe.c[0]);
      r.setProperty('--pe2', pe.c[1]);
    } else ['--pe', '--pe2'].forEach((v) => r.removeProperty(v));
  }
  let cfg = lee();
  const p0 = quien(cfg.p);

  // la cara del personaje para los avatares redondos (botón "Una frase" y Mis números): <use href="#cuerpo">
  function caraAvatar(svg, k, av = 1, dx = 0) {
    document.querySelectorAll('#cuerpo').forEach((e) => e.removeAttribute('id'));
    svg.querySelector('.cu').id = 'cuerpo';
    let vb = '595 -12 220 220';
    if (k != 'chica') {
      const caja = document.createElement('div');
      caja.style.cssText = 'position:fixed;left:-9999px;top:0;width:800px;visibility:hidden';
      const c = svg.cloneNode(true);
      c.querySelector('#cuerpo')?.removeAttribute('id');
      caja.append(c);
      document.body.append(caja);
      const cu = c.querySelector('.cu');
      let x0 = Infinity,
        y0 = Infinity,
        x1 = -Infinity,
        y1 = -Infinity;
      cu.querySelectorAll('.cab').forEach((g) => {
        let m = new DOMMatrix();
        for (let e = g; e && e != cu; e = e.parentNode) {
          const t = e.transform?.baseVal?.consolidate();
          if (t) m = DOMMatrix.fromMatrix(t.matrix).multiply(m);
        }
        const b = g.getBBox();
        [
          [b.x, b.y],
          [b.x + b.width, b.y + b.height],
        ].forEach(([x, y]) => {
          const p = new DOMPoint(x, y).matrixTransform(m);
          x0 = Math.min(x0, p.x);
          y0 = Math.min(y0, p.y);
          x1 = Math.max(x1, p.x);
          y1 = Math.max(y1, p.y);
        });
      });
      caja.remove();
      if (isFinite(x0)) {
        const lado = (y1 - y0) * 1.3 * av;
        vb = [(x0 + x1) / 2 - lado / 2 + dx * lado, y0 - lado * 0.08, lado, lado]
          .map((v) => +v.toFixed(1))
          .join(' ');
      }
    }
    window.CUERPO_VB = vb;
    document.querySelectorAll('use[href="#cuerpo"]').forEach((u) => u.parentNode.setAttribute('viewBox', vb));
  }
  if (p0 != 'chica') {
    const nuevo = original[p0].cloneNode(true);
    portada.replaceWith(nuevo);
    caraAvatar(nuevo, p0, CARA[p0].av, CARA[p0].dx);
  }
  window.YOLEO_CARA = CARA[p0];
  aplicar(cfg);

  /* ---------- botón y panel ---------- */
  document.body.insertAdjacentHTML(
    'beforeend',
    `<button class="pzb" id="pzb" type="button" aria-expanded="false" aria-controls="pzp" title="Cambiar personaje y colores">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7z"/><circle cx="7.5" cy="11" r="1.2" fill="currentColor"/><circle cx="10.5" cy="7.3" r="1.2" fill="currentColor"/><circle cx="15" cy="7.6" r="1.2" fill="currentColor"/></svg>
      <span class="vh">Cambiar personaje y colores</span></button>
    <section class="pzp" id="pzp" hidden aria-label="Personaje y colores">
      <p class="pzt">Tu personaje</p>
      <div class="pzo" id="pzop">${OPCIONES.map(
        ([v, l]) => `<label><input type="radio" name="pzop" value="${v}"><span>Opción ${l}</span></label>`,
      ).join('')}</div>
      <div class="pzg">
        <div><p class="pzl">Tono de piel</p><div class="pzw" id="pzpi"></div></div>
        <div><p class="pzl">Color de pelo</p><div class="pzw" id="pzpe"></div></div>
      </div>
      <p class="pzl">Paleta de colores</p>
      <div class="pzc" id="pzc">${PALETAS.map(
        (q) =>
          `<label style="--f:${q.fo};--r:${q.ro}"><input type="radio" name="pzc" value="${q.id}"><span><i aria-hidden="true"></i>${q.n}</span></label>`,
      ).join('')}</div>
    </section>`,
  );
  const ronda = (id, nombre, lista) =>
    ($(id).innerHTML = lista
      .map(
        (x, i) =>
          `<label style="--c:${x.c[0]}" title="${x.n}"><input type="radio" name="${nombre}" value="${i}"><span class="vh">${x.n}</span></label>`,
      )
      .join(''));
  ronda('pzpi', 'pzpi', PIELES);
  ronda('pzpe', 'pzpe', PELOS);
  const panel = $('pzp'),
    boton = $('pzb');
  function marcar() {
    const sel = (n, v) =>
      panel.querySelectorAll(`input[name=${n}]`).forEach((x) => (x.checked = x.value == v));
    sel('pzop', quien(cfg.p));
    sel('pzpi', cfg.pi ?? 1);
    sel('pzpe', cfg.pe ?? 3);
    sel('pzc', cfg.pa || 'chicle');
  }
  marcar();
  const abrir = (si) => {
    panel.hidden = !si;
    boton.setAttribute('aria-expanded', si);
  };
  boton.onclick = () => abrir(panel.hidden);
  document.addEventListener(
    'keydown',
    (e) => e.key == 'Escape' && !panel.hidden && (abrir(false), boton.focus()),
  );
  document.addEventListener('pointerdown', (e) => {
    if (!panel.hidden && !panel.contains(e.target) && !boton.contains(e.target)) abrir(false);
  });
  panel.addEventListener('change', (e) => {
    const t = e.target;
    if (t.name == 'pzop') {
      // cambiar de dibujo reacomoda la burbuja y la frase: se recarga la página
      cfg = { ...cfg, p: t.value };
      guarda(cfg);
      scrollTo(0, 0);
      location.reload();
      return;
    }
    if (t.name == 'pzpi') cfg = { ...cfg, pi: +t.value };
    if (t.name == 'pzpe') cfg = { ...cfg, pe: +t.value };
    if (t.name == 'pzc') cfg = { ...cfg, pa: t.value };
    guarda(cfg);
    aplicar(cfg);
  });
}
