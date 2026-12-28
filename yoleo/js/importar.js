/* Yo leo: la bienvenida, el archivo de cada persona y Open Library.
   Todo queda en este navegador: no hay servidor ni cuentas. */
{
  const $ = (i) => document.getElementById(i);
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const CLAVE = 'yoleo:v1',
    CACHE = 'yoleo:ol';
  // cada paleta junta el fondo con la ropa, el libro, el color de acento y los fondos de Mis números
  // pu: los cuatro colores de los puntitos del dibujo (sin negro)
  const PALETAS = [
    {
      id: 'chicle',
      n: 'Chicle',
      fo: '#ffd9ea',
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
      fo: '#ece2f7',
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
      fo: '#ffe1cf',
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
      fo: '#fdeec4',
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
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', q ? q.fo : '#ffd9ea');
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
  const lee = (k) => {
    try {
      return JSON.parse(localStorage.getItem(k) || 'null');
    } catch {
      return null;
    }
  };
  const guarda = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
      return true;
    } catch {
      return false;
    }
  };
  // en memoria por si el navegador no deja guardar
  let enMemoria = null;

  /* ---------- personaje ---------- */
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
  const marcar = (svg) =>
    // los colores de los puntitos se reparten mezclados, sin dos iguales seguidos
    svg
      .querySelectorAll('.fo .pu')
      .forEach((g, i) =>
        g
          .querySelectorAll('path')
          .forEach((x) => (x.dataset.pu = [0, 1, 2, 3, 1, 3, 0, 2, 3, 0, 2, 1][i % 12])),
      );
  // qué color del dibujo es piel (p0 base, p1 sombra, ru rubor) o pelo (pe, pe2), según cada personaje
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
  const tonos = (svg, k) => {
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
      // el pelo de B y de C/D está solo en la cabeza; lo oscuro del resto del cuerpo no es pelo
      if (r.startsWith('pe') && k != 'chica' && !x.closest('.cab')) return;
      if (r.startsWith('pe') && (SOMBRA_CUELLO[k] || []).includes(n++)) return;
      x.dataset.t = r;
    });
  };
  marcar(document.querySelector('.portada .chica'));
  marcar($('tchico').content.querySelector('svg'));
  marcar($('tc').content.querySelector('svg'));
  marcar($('td').content.querySelector('svg'));
  // anteojos de la opción A: oscuros como los de los otros tres
  document
    .querySelectorAll('.portada .chica .cab [stroke="#ffffff"]')
    .forEach((x) => x.setAttribute('stroke', '#211a3d'));
  tonos(document.querySelector('.portada .chica'), 'chica');
  tonos($('tchico').content.querySelector('svg'), 'chico');
  tonos($('tc').content.querySelector('svg'), 'c');
  tonos($('td').content.querySelector('svg'), 'd');
  const ilu = document.querySelector('.portada .ilu');
  const original = {
    chica: document.querySelector('.portada .chica').cloneNode(true),
    chico: $('tchico').content.querySelector('svg'),
    c: $('tc').content.querySelector('svg'),
    d: $('td').content.querySelector('svg'),
  };
  // la burbuja y la frase se ubican según dónde está la cara de cada personaje
  const CARA = {
    chica: { bx: 0.61, by: 0.05, fy: 0.24, fx: 0.5, r: 1268.54 / 955.49 },
    chico: { bx: 0.605, by: 0.05, fy: 0.22, fx: 0.55, r: 964.54 / 730.87 },
    c: { bx: 0.43, by: 0.07, fy: 0.2, fx: 0.367, r: 1268.54 / 955.49, av: 0.6, dx: -0.1 },
    d: { bx: 0.675, by: 0.078, fy: 0.208, fx: 0.598, r: 1268.54 / 955.49, av: 0.6, dx: 0.12 },
  };
  function vestir(cfg) {
    const r = document.documentElement.style;
    const q = PALETAS.find((x) => x.id == cfg.pa) || PALETAS.find((x) => x.fo == cfg.fo) || PALETAS[0];
    ponerPaleta(r, q);
    const pi = PIELES[cfg.pi ?? 1] || PIELES[1],
      pe = PELOS[cfg.pe ?? 3] || PELOS[3];
    ['p0', 'p1', 'ru'].forEach((t, i) => r.setProperty('--' + t, pi.c[i]));
    r.setProperty('--pe', pe.c[0]);
    r.setProperty('--pe2', pe.c[1]);
    // sin nombre todavía: un espacio para completar, "______ lee"
    document.querySelectorAll('.nom').forEach((e) => {
      e.textContent = cfg.n || '';
      e.classList.toggle('vacio', !cfg.n);
    });
    document.querySelectorAll('.ver').forEach((e) => (e.textContent = 'lee'));
    document.title = cfg.n ? `${cfg.n} lee` : 'Yo leo';
    window.YOLEO_CARA = CARA[cfg.p] || CARA.chica;
  }
  // cada dibujo sabe qué personaje es
  Object.entries(original).forEach(([k, svg]) => (svg.dataset.p = k));
  const quien = (p) => (original[p] ? p : 'chica');
  function ponerPersonaje(cfg) {
    const actual = ilu.querySelector('.chica');
    if ((actual.dataset.p || 'chica') == quien(cfg.p)) return;
    const k = quien(cfg.p),
      nuevo = original[k].cloneNode(true);
    actual.replaceWith(nuevo);
    caraAvatar(nuevo, k, CARA[k].av, CARA[k].dx);
  }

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

  /* ---------- CSV ---------- */
  function csv(t) {
    const filas = [];
    let f = [],
      c = '',
      q = false;
    t = t.replace(/^\uFEFF/, '');
    for (let i = 0; i < t.length; i++) {
      const x = t[i];
      if (q) {
        if (x == '"') {
          if (t[i + 1] == '"') {
            c += '"';
            i++;
          } else q = false;
        } else c += x;
      } else if (x == '"') q = true;
      else if (x == ',') {
        f.push(c);
        c = '';
      } else if (x == '\n' || x == '\r') {
        if (x == '\r' && t[i + 1] == '\n') i++;
        f.push(c);
        filas.push(f);
        f = [];
        c = '';
      } else c += x;
    }
    if (c || f.length) {
      f.push(c);
      filas.push(f);
    }
    const cab = filas.shift() || [];
    return filas
      .filter((r) => r.some((v) => v.trim()))
      .map((r) => Object.fromEntries(cab.map((k, i) => [k.trim(), (r[i] || '').trim()])));
  }
  const fecha = (d) => {
    const m = String(d || '').match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
    return m ? `${m[1]}/${m[2].padStart(2, '0')}/${m[3].padStart(2, '0')}` : '';
  };
  const hoy = () => {
    const d = new Date();
    return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}`;
  };
  const isbn = (s) => String(s || '').replace(/[^0-9Xx]/g, '');
  const lineas = (s) =>
    String(s || '')
      .replace(/<\s*br\s*\/?>/gi, '\n')
      .replace(/<\/p>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .split(/\n+/)
      .map((x) => x.trim())
      .filter(Boolean);
  // Goodreads agrega la saga al título: "Título (Saga, #2)"
  const sinSaga = (t) => t.replace(/\s*\([^()]*#[\d.]+\)\s*$/, '').trim() || t;

  function convertir(filas) {
    if (!filas.length) throw new Error('Este archivo está vacío. ¿Seguro que es el que bajaste?');
    const k = Object.keys(filas[0]);
    let tipo;
    if (k.includes('Exclusive Shelf') && k.includes('Book Id')) tipo = 'goodreads';
    else if (k.includes('Hardcover Book ID') && k.includes('Status')) tipo = 'hardcover';
    else
      throw new Error(
        'Mmm, no reconozco este archivo. Tiene que ser el .csv que te da Goodreads o Hardcover, tal cual lo bajaste.',
      );
    const L = [];
    for (const f of filas) {
      let l;
      if (tipo == 'goodreads') {
        const s = { read: 'read', 'to-read': 'to-read', 'currently-reading': 'currently-reading' }[
          f['Exclusive Shelf']
        ];
        if (!s || !f.Title) continue;
        l = {
          id: +f['Book Id'],
          t: sinSaga(f.Title),
          a: f.Author || '',
          p: +f['Number of Pages'] || 0,
          r: +f['My Rating'] || 0,
          d: s == 'read' ? fecha(f['Date Read']) : '',
          e: fecha(f['Date Added']),
          s,
          n: isbn(f.ISBN13) || isbn(f.ISBN),
        };
        const w = lineas(f['My Review']);
        if (w.length) l.w = w;
        if (/true/i.test(f.Spoiler)) l.x = 1;
      } else {
        const s = { Read: 'read', 'Want to Read': 'to-read', 'Currently Reading': 'currently-reading' }[
          f.Status
        ];
        if (!s || !f.Title) continue;
        l = {
          id: +f['Hardcover Book ID'],
          t: f.Title,
          a: f.Author || '',
          p: +f.Pages || 0,
          r: +f.Rating || 0,
          d: s == 'read' ? fecha(f['Date Finished']) : '',
          e: fecha(f['Date Added']),
          s,
          n: isbn(f['ISBN 13']) || isbn(f['ISBN 10']),
        };
        const w = lineas(f.Review);
        if (w.length) l.w = w;
        if (/true/i.test(f['Review Contains Spoilers'])) l.x = 1;
        if (s == 'currently-reading' && fecha(f['Date Started'])) l.q = fecha(f['Date Started']);
      }
      if (!l.id) l.id = 1e9 + L.length;
      L.push(l);
    }
    if (!L.length) throw new Error('No encontré libros en este archivo. Fijate de exportar tu biblioteca completa.');
    return { tipo, L };
  }

  /* ---------- Open Library: tapas y géneros ---------- */
  const GENEROS = {
    d: /thriller|suspense|psychological/i,
    m: /horror|ghost|haunt/i,
    p: /myster|detective|crime|murder|sherlock|poirot/i,
    f: /fantas|magic|dragons|witch/i,
    a: /romance|love stories/i,
    r: /science fiction|dystop|sci-fi/i,
  };
  const SUELTOS = {
    j: /gothic/i,
    k: /paranormal|supernatural|vampire/i,
    i: /historical fiction|history/i,
    c: /contemporary|realistic|domestic fiction|family life/i,
    v: /classic/i,
    g: /young adult|\bya\b|teen/i,
    h: /lgbt|queer|gay|lesbian|bisexual|transgender/i,
  };
  const DESDE_GENERO = { d: 'n', m: 'w', j: 'w', k: 'w', p: 's', f: 'z', a: 'q', r: 'y', o: 'u' };
  function etiquetas(subs) {
    const n = (r) => subs.filter((s) => r.test(s)).length;
    const g = Object.entries(GENEROS)
      .map(([k, r]) => [k, n(r)])
      .filter((x) => x[1])
      .sort((x, y) => y[1] - x[1])
      .map((x) => x[0]);
    const sueltos = Object.entries(SUELTOS)
      .filter(([, r]) => n(r))
      .map((x) => x[0]);
    const ficcion = subs.some((s) => /fiction|novel/i.test(s) && !/non-?fiction/i.test(s));
    if (
      !g.length &&
      !ficcion &&
      subs.some((s) => /non-?fiction|biography|essays|self-help|business/i.test(s))
    )
      sueltos.push('o');
    const ga = [...g, ...sueltos];
    const ma = [...new Set(ga.map((k) => DESDE_GENERO[k]).filter(Boolean))];
    if (subs.some((s) => /humou?r|comic|satire/i.test(s))) ma.push('x');
    if (subs.some((s) => /grief|death|loss|bereavement/i.test(s))) ma.push('t');
    if (subs.some((s) => /adventure/i.test(s)) && !ma.includes('z')) ma.push('z');
    // los filtros usan lo principal: hasta dos géneros y dos moods
    return { m: [...ga.slice(0, 2), ...ma.slice(0, 2)], ga, ma };
  }
  const tiempo = (ms) => (AbortSignal.timeout ? AbortSignal.timeout(ms) : undefined);
  async function buscar(l) {
    const campos = 'fields=key,subject,cover_i,number_of_pages_median&limit=1';
    const urls = [];
    if (l.n) urls.push(`https://openlibrary.org/search.json?isbn=${l.n}&${campos}`);
    urls.push(
      `https://openlibrary.org/search.json?title=${encodeURIComponent(l.t)}&author=${encodeURIComponent(
        l.a.split(',')[0],
      )}&${campos}`,
    );
    for (const u of urls) {
      const r = await fetch(u, { signal: tiempo(15000) });
      if (!r.ok) throw new Error(r.status);
      const d = (await r.json()).docs?.[0];
      if (d)
        return {
          s: (d.subject || []).slice(0, 60),
          c: d.cover_i || 0,
          p: d.number_of_pages_median || 0,
          k: d.key,
        };
    }
    return { s: [], c: 0, p: 0 };
  }
  // el color más vivo de la tapa, como en Milagros lee
  function color(src) {
    return new Promise((ok) => {
      const im = new Image();
      im.crossOrigin = 'anonymous';
      const fin = setTimeout(() => ok(''), 8000);
      im.onload = () => {
        clearTimeout(fin);
        try {
          const cv = document.createElement('canvas');
          cv.width = 48;
          cv.height = 72;
          const x = cv.getContext('2d', { willReadFrequently: true });
          x.drawImage(im, 0, 0, 48, 72);
          const d = x.getImageData(0, 0, 48, 72).data,
            h = Array.from({ length: 24 }, () => [0, 0, 0, 0]);
          for (let i = 0; i < d.length; i += 4) {
            const r = d[i] / 255,
              g = d[i + 1] / 255,
              b = d[i + 2] / 255,
              M = Math.max(r, g, b),
              c = M - Math.min(r, g, b);
            if (c < 0.18) continue;
            const t = M == r ? ((g - b) / c + 6) % 6 : M == g ? (b - r) / c + 2 : (r - g) / c + 4,
              k = h[Math.floor(t * 4) % 24];
            k[0] += r * c;
            k[1] += g * c;
            k[2] += b * c;
            k[3] += c;
          }
          const k = h.sort((a, b) => b[3] - a[3])[0];
          if (k[3] < 45) return ok('');
          const v = [k[0] / k[3], k[1] / k[3], k[2] / k[3]],
            q = 0.92 / Math.max(...v);
          ok(
            '#' +
              v
                .map((y) =>
                  Math.round(Math.min(1, y * Math.max(1, q)) * 255)
                    .toString(16)
                    .padStart(2, '0'),
                )
                .join(''),
          );
        } catch {
          ok('');
        }
      };
      im.onerror = () => {
        clearTimeout(fin);
        ok('');
      };
      im.src = src;
    });
  }
  async function completar(L, avisa) {
    const cache = lee(CACHE) || {};
    const clave = (l) => l.n || (l.t + '|' + l.a).toLowerCase();
    let hechos = 0,
      fallas = 0,
      i = 0;
    const uno = async (l) => {
      let x = cache[clave(l)];
      if (!x) {
        try {
          x = await buscar(l);
          if (x.c) x.o = await color(`https://covers.openlibrary.org/b/id/${x.c}-S.jpg`);
          cache[clave(l)] = x;
        } catch {
          fallas++;
          x = null;
        }
      }
      if (x) {
        Object.assign(l, etiquetas(x.s));
        if (x.c) l.img = `https://covers.openlibrary.org/b/id/${x.c}-M.jpg`;
        else if (l.n) l.img = `https://covers.openlibrary.org/b/isbn/${l.n}-M.jpg?default=false`;
        if (x.o) l.o = x.o;
        if (!l.p && x.p) l.p = x.p;
        if (x.k) l.ol = x.k;
      } else {
        l.m = [];
        if (l.n) l.img = `https://covers.openlibrary.org/b/isbn/${l.n}-M.jpg?default=false`;
      }
      avisa(++hechos, L.length);
    };
    // de a cinco pedidos, para no saturar a Open Library
    await Promise.all(
      Array.from({ length: 5 }, async () => {
        while (i < L.length) await uno(L[i++]);
      }),
    );
    guarda(CACHE, cache);
    return fallas;
  }

  /* ---------- bienvenida ---------- */
  const bv = $('bv'),
    form = $('bvform');
  const pinta = (act) =>
    ($('bvpa').innerHTML = PALETAS.map(
      (q) =>
        `<label style="--f:${q.fo};--r:${q.ro}"><input type="radio" name="pa" value="${q.id}"${
          q.id == act ? ' checked' : ''
        }><span><i aria-hidden="true"></i>${q.n}</span></label>`,
    ).join(''));
  const COMO = {
    goodreads: [
      'Desde la compu, entrá a <a href="https://www.goodreads.com/review/import" target="_blank" rel="noopener">goodreads.com/review/import</a>.',
      'Tocá <b>Export Library</b> y esperá un ratito a que aparezca el link.',
      'Bajá el archivo y subilo acá abajo. ¡Eso es todo!',
    ],
    hardcover: [
      'Entrá a <a href="https://hardcover.app/account/exports" target="_blank" rel="noopener">hardcover.app/account/exports</a>.',
      'Tocá <b>Export</b>. En unos minutos te llega el archivo.',
      'Bajalo y subilo acá abajo. ¡Eso es todo!',
    ],
  };
  // tercera opción: copia propia en GitHub que se actualiza sola con el token personal de Hardcover
  COMO.github = [
    'Entrá a <a href="https://github.com/milagrosalcalde/milagros-lee" target="_blank" rel="noopener">la plantilla en GitHub</a> y tocá <b>Use this template</b>: así creás tu propia copia.',
    'En Hardcover, andá a <a href="https://hardcover.app/account/api" target="_blank" rel="noopener">hardcover.app/account/api</a> y copiá tu token. Es como una llave, así que no se lo pases a nadie.',
    'En tu copia, entrá a <b>Settings → Secrets and variables → Actions → New repository secret</b>. Ponele de nombre <code>HARDCOVER_TOKEN</code> y pegá tu token.',
    'En <b>Settings → Pages</b>, elegí <b>GitHub Actions</b>. Para poner tu nombre y tu personaje, editá <code>yoleo/config.json</code>. ¡Listo! Tu biblioteca se actualiza sola todos los días.',
  ];
  let archivo = null,
    guardado = null;
  const elegido = (n) => form.querySelector(`input[name=${n}]:checked`)?.value;
  function cfgForm() {
    const q = PALETAS.find((x) => x.id == elegido('pa')) || PALETAS[0];
    return {
      n: $('bvn').value.trim().slice(0, 24),
      p: elegido('p') || 'chica',
      pa: q.id,
      ro: q.ro,
      fo: q.fo,
      f: elegido('f') || 'goodreads',
      pi: +(elegido('pi') ?? 1),
      pe: +(elegido('pe') ?? 3),
    };
  }
  // nubes, brillos, puntitos y la pila de libros del mismo dibujo, alrededor del avatar
  const NS = 'http://www.w3.org/2000/svg';
  const ADORNOS = [
    ['.nu', 0, 'n1'],
    ['.nu', 1, 'n2'],
    ['.ch', 0, 'b1'],
    ['.ch', 1, 'b2'],
    ['.ch', 2, 'b3'],
    ['.pu:has(path[data-pu="0"])', 0, 'd1'],
    ['.pu:has(path[data-pu="1"])', 0, 'd2'],
    ['.pu:has(path[data-pu="2"])', 0, 'd3'],
    ['.pu:has(path[data-pu="3"])', 0, 'd4'],
  ];
  function adornos(svg) {
    const caja = $('bvdeco');
    caja.innerHTML = '';
    const ocultos = [...svg.querySelectorAll('.fo, .li')];
    ocultos.forEach((g) => (g.style.display = 'inline'));
    for (const [sel, i, cls] of ADORNOS) {
      const g = svg.querySelectorAll(sel)[i];
      if (!g) continue;
      const b = g.getBBox();
      if (!b.width) continue;
      const s = document.createElementNS(NS, 'svg');
      s.setAttribute('viewBox', `${b.x} ${b.y} ${b.width} ${b.height}`);
      s.setAttribute('class', 'ad ' + cls);
      const c = g.cloneNode(true);
      c.removeAttribute('class');
      c.removeAttribute('style');
      s.append(c);
      caja.append(s);
    }
    ocultos.forEach((g) => (g.style.display = ''));
    const lib = $('tlibro').content.querySelector('svg').cloneNode(true);
    lib.setAttribute('class', 'ad la');
    caja.append(lib);
  }
  // solo los transform del dibujo, sin las animaciones de CSS (que mueven la cabeza o hacen subir al personaje)
  function atributos(svg, g) {
    let m = new DOMMatrix();
    for (let e = g; e && e != svg; e = e.parentNode) {
      const t = e.transform?.baseVal?.consolidate();
      if (t) m = DOMMatrix.fromMatrix(t.matrix).multiply(m);
    }
    return m;
  }
  // caja de un grupo en las coordenadas del dibujo entero (los personajes C y D están escalados)
  function enSvg(svg, g) {
    const b = g.getBBox(),
      m = atributos(svg, g),
      p = [
        [b.x, b.y],
        [b.x + b.width, b.y + b.height],
      ].map(([x, y]) => new DOMPoint(x, y).matrixTransform(m));
    return { x: p[0].x, y: p[0].y, width: p[1].x - p[0].x, height: p[1].y - p[0].y };
  }
  function previa() {
    const c = cfgForm();
    vestir(c);
    const v = $('bvil');
    if (!v.firstChild || v.firstChild.dataset.p != quien(c.p)) {
      v.innerHTML = '';
      const svg = original[quien(c.p)].cloneNode(true);
      svg.querySelector('#cuerpo')?.removeAttribute('id');
      svg.removeAttribute('role');
      v.append(svg);
      // un redondel con la cara: recorta el dibujo alrededor de la cabeza
      const bs = [...svg.querySelectorAll('.cab')].map((g) => enSvg(svg, g)),
        k = {
          x: Math.min(...bs.map((b) => b.x)),
          y: Math.min(...bs.map((b) => b.y)),
          w: Math.max(...bs.map((b) => b.x + b.width)),
          h: Math.max(...bs.map((b) => b.y + b.height)),
        },
        lado = (k.h - k.y) * 1.3 * (CARA[quien(c.p)].av || 1),
        cx = (k.x + k.w) / 2;
      const dx = (CARA[quien(c.p)].dx || 0) * lado;
      svg.setAttribute('viewBox', `${cx - lado / 2 + dx} ${k.y - lado * 0.08} ${lado} ${lado}`);
      adornos(svg);
    }
    $('bvc').innerHTML = COMO[c.f].map((x) => `<li>${x}</li>`).join('');
    const gh = c.f == 'github';
    bv.classList.toggle('gh', gh);
    $('bvok').textContent = guardado?.libros ? 'Guardar cambios' : 'Armar mi biblioteca';
  }
  function abrir(cfg) {
    document.body.classList.add('bienvenida');
    pinta(cfg?.pa || PALETAS.find((q) => q.fo == cfg?.fo)?.id || PALETAS[0].id);
    const ronda = (id, nombre, lista, act) =>
      ($(id).innerHTML = lista
        .map(
          (x, i) =>
            `<label style="--c:${x.c[0]}" title="${x.n}"><input type="radio" name="${nombre}" value="${i}"${
              i == act ? ' checked' : ''
            }><span class="vh">${x.n}</span></label>`,
        )
        .join(''));
    ronda('bvpi', 'pi', PIELES, cfg?.pi ?? 1);
    ronda('bvpe', 'pe', PELOS, cfg?.pe ?? 3);
    if (cfg) {
      $('bvn').value = cfg.n || '';
      form.querySelector(`input[name=p][value=${cfg.p}]`).checked = true;
      form.querySelector(`input[name=f][value=${cfg.f}]`).checked = true;
      $('bvt').textContent = 'Cambiá tu biblioteca';
      $('bvok').textContent = 'Guardar cambios';
      $('bvdt').innerHTML = '¿Leíste algo nuevo? <b>Subí tu archivo otra vez</b> (si querés)';
      $('bvno').hidden = false;
    }
    bv.hidden = false;
    $('lib').hidden = $('fc').hidden = $('nv').hidden = true;
    scrollTo(0, 0);
    previa();
    setTimeout(() => $('bvn').focus({ preventScroll: true }), 50);
  }
  form.addEventListener('input', (e) => {
    if (e.target.type != 'file') previa();
  });
  form.addEventListener('change', previa);
  $('bvarch').onchange = () => elegir($('bvarch').files[0]);
  const drop = $('bvd');
  ['dragenter', 'dragover'].forEach((t) =>
    drop.addEventListener(t, (e) => {
      e.preventDefault();
      drop.classList.add('sobre');
    }),
  );
  ['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, () => drop.classList.remove('sobre')));
  drop.addEventListener('drop', (e) => {
    e.preventDefault();
    elegir(e.dataTransfer.files[0]);
  });
  function elegir(f) {
    if (!f) return;
    archivo = f;
    drop.classList.add('listo');
    $('bvdt').innerHTML = '<b></b> <span>¡listo!</span>';
    $('bvdt').querySelector('b').textContent = f.name;
    error('');
  }
  function error(t) {
    $('bverr').textContent = t;
    $('bverr').hidden = !t;
  }
  $('bvno').onclick = () => {
    scrollTo(0, 0);
    location.reload();
  };
  form.onsubmit = async (e) => {
    e.preventDefault();
    const c = cfgForm();
    if (c.f == 'github') return;
    if (!c.n) {
      error('Falta tu nombre: es el que va en el título.');
      return $('bvn').focus();
    }
    if (!archivo && !guardado?.libros) {
      error('Falta subir tu archivo de libros.');
      return drop.focus();
    }
    error('');
    let libros = guardado?.libros,
      fallas = 0;
    const btn = $('bvok');
    btn.disabled = true;
    if (archivo) {
      $('bvprog').hidden = false;
      const pt = $('bvpt'),
        pb = $('bvpb');
      try {
        const { tipo, L } = convertir(csv(await archivo.text()));
        c.f = tipo;
        // lo que ya estaba leyendo conserva desde cuándo lo vimos
        const antes = new Map((guardado?.libros || []).map((l) => [l.id, l]));
        L.forEach((l) => {
          if (l.s == 'currently-reading') {
            const a = antes.get(l.id);
            l.u = l.q || (a?.s == 'currently-reading' && a.u) || hoy();
            l.k = l.u;
          }
        });
        pt.textContent = `¡Encontré ${L.length} libros! Ahora busco sus tapas…`;
        fallas = await completar(L, (n, t) => {
          pb.style.width = (n / t) * 100 + '%';
          pt.textContent = `Buscando tapas: ${n} de ${t}`;
        });
        libros = L;
      } catch (err) {
        btn.disabled = false;
        $('bvprog').hidden = true;
        return error(err.message || 'No pude abrir el archivo. ¿Probás subirlo de nuevo?');
      }
    }
    const datos = { cfg: c, libros, cuando: hoy(), fallas };
    if (!guarda(CLAVE, datos)) {
      enMemoria = datos;
      return mostrar(datos, true);
    }
    scrollTo(0, 0);
    location.hash = '';
    location.reload();
  };

  /* ---------- la biblioteca ---------- */
  function mostrar(d, sinGuardar, deGithub) {
    document.body.classList.remove('bienvenida');
    bv.hidden = true;
    $('lib').hidden = false;
    vestir(d.cfg);
    ponerPersonaje(d.cfg);
    $('fte').textContent = d.cfg.f == 'hardcover' ? 'Hardcover' : 'Goodreads';
    window.YOLEO_DESAFIO = d.cfg.meta ? { [new Date().getFullYear()]: d.cfg.meta } : {};
    if (!deGithub)
      $('aj').onclick = () => {
        guardado = d;
        abrir(d.cfg);
      };
    if (d.fallas && d.fallas >= d.libros.length / 2)
      $('sv').insertAdjacentHTML(
        'beforebegin',
        '<p class="aviso">Esta vez no pude traer las tapas ni los géneros, así que por ahora tus libros tienen tapas dibujadas. Probá más tarde: tocá el lápiz y volvé a subir el archivo.</p>',
      );
    if (sinGuardar)
      $('sv').insertAdjacentHTML(
        'beforebegin',
        '<p class="aviso">Ojo: este navegador no guarda tu biblioteca. Si recargás la página, vas a tener que subir el archivo de nuevo.</p>',
      );
    window.arrancarBiblioteca(d.libros.map((l) => ({ ...l, m: l.m || [] })));
  }
  // Copia propia con Hardcover + GitHub: si el sitio trae libros.json (lo arma el workflow con el token
  // de su dueña o dueño), se muestra esa biblioteca con lo que diga config.json, sin bienvenida.
  const fijo = (r) => (r.ok ? r.json() : null);
  Promise.all([
    fetch('libros.json', { cache: 'no-store' })
      .then(fijo)
      .catch(() => null),
    fetch('config.json', { cache: 'no-store' })
      .then(fijo)
      .catch(() => null),
  ]).then(([L, c]) => {
    if (Array.isArray(L) && L.length) {
      c = c || {};
      const cfg = {
        n: String(c.nombre || '').slice(0, 24),
        p: c.personaje || 'chica',
        pa: c.paleta || 'chicle',
        pi: c.piel ?? 1,
        pe: c.pelo ?? 3,
        f: 'hardcover',
      };
      const q = PALETAS.find((x) => x.id == cfg.pa) || PALETAS[0];
      Object.assign(cfg, { pa: q.id, fo: q.fo, ro: q.ro });
      $('aj').hidden = true;
      return mostrar({ cfg, libros: L }, false, true);
    }
    guardado = enMemoria || lee(CLAVE);
    if (guardado?.libros?.length && guardado.cfg) mostrar(guardado);
    else abrir(null);
  });
}
