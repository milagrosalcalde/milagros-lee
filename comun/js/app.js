{
  // En Yo leo, importar.js arma los libros desde el archivo de cada persona y llama a arrancarBiblioteca.
  // En Milagros lee, los libros vienen de libros.json, que se actualiza todos los días con Hardcover.
  if (window.YOLEO) window.arrancarBiblioteca = (B) => inicio(B);
  else
    fetch('libros.json', { cache: 'no-cache' })
      .then((r) => {
        if (!r.ok) throw r.status;
        return r.json();
      })
      .then(inicio)
      .catch(() => {
        document.getElementById('sv').innerHTML =
          '<p class="no">No se pudo cargar la biblioteca. Probá recargar.</p>';
      });
  function inicio(B) {
    const $ = (i) => document.getElementById(i),
      calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const lenis = window.Lenis ? new Lenis({ autoRaf: true, lerp: 0.055, wheelMultiplier: 0.85 }) : null;
    function ir(y, suave) {
      if (lenis) {
        if (suave) lenis.scrollTo(y, { duration: 1.2 });
        else {
          lenis.reset?.();
          scrollTo(0, y);
        }
      } else scrollTo({ top: y, behavior: suave && !calm ? 'smooth' : 'auto' });
    }
    // personaje.js elige el dibujo y avisa dónde queda la cara
    const K = window.YOLEO_CARA || { bx: 0.64, by: 0.02, fy: 0.24, fx: 0.5, r: 1.328 };
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
    const M = {
      d: ['Thriller', '#ef2790', '#fff', 'thriller, suspenso, psicológico'],
      m: ['Terror', '#3b3268', '#fdf3e1', 'terror'],
      p: ['Policial', '#f3be25', '#3b3268', 'misterio, policial'],
      f: ['Fantasía', '#bad9f3', '#3b3268', 'fantasía'],
      a: ['Romance', '#f468bb', '#3b3268', 'romance'],
      r: ['Ciencia ficción', '#9fa4da', '#3b3268', 'ciencia ficción, distopía'],
      n: ['Comerme las uñas', '#f497a2', '#3b3268', 'tenso'],
      w: ['Ver todo negro', '#3b3268', '#fdf3e1', 'oscuro'],
      t: ['Llorar en el bondi', '#616abc', '#fff', 'triste'],
      l: ['Sentir cosas', '#fbd3d6', '#3b3268', 'emotivo'],
      x: ['Reírme un rato', '#f3be25', '#3b3268', 'divertido'],
      q: ['Recibir un mimo', '#d3ecfa', '#3b3268', 'esperanzador, liviano, relajante'],
      z: ['Vivir una aventura', '#f5a70e', '#3b3268', 'aventurero'],
      y: ['Quemarme la cabeza', '#9fa4da', '#3b3268', 'reflexivo, desafiante'],
      e: ['Encariñarme', '#f7a8c8', '#3b3268', 'personajes queribles'],
      b: ['Odiarlos a todos', '#e46a5e', '#fff', 'personajes detestables'],
      g: ['Juvenil', '#f497a2', '#3b3268', 'juvenil'],
      h: ['LGBTQ+', '#d5d8f0', '#3b3268', 'LGBTQ+'],
      j: ['Gótico', '#616abc', '#fff', 'gótico'],
      k: ['Paranormal', '#c9b6e4', '#3b3268', 'paranormal, sobrenatural'],
      i: ['Histórico', '#fbd3d6', '#3b3268', 'histórico'],
      c: ['Contemporáneo', '#fbe3a0', '#3b3268', 'contemporáneo'],
      o: ['No ficción', '#d3ecfa', '#3b3268', 'no ficción'],
      s: ['Atar cabos', '#fbe3a0', '#3b3268', 'misterioso'],
      u: ['Aprender algo', '#d5d8f0', '#3b3268', 'informativo'],
      v: ['Clásicos', '#f3e2c0', '#3b3268', 'clásicos'],
    };
    const C = [
      ['#ef2790', '#3b3268', '#3b3268'],
      ['#f3be25', '#ef2790', '#3b3268'],
      ['#bad9f3', '#4253ad', '#3b3268'],
      ['#616abc', '#f3be25', '#fff6dd'],
      ['#3b3268', '#f368ba', '#ffe9c9'],
      ['#ffb8d9', '#c01f7a', '#3b3268'],
      ['#4253ad', '#bad9f3', '#ffffff'],
      ['#f3e2c0', '#ef2790', '#3b3268'],
      ['#9fa4da', '#616abc', '#3b3268'],
      ['#d5d8f0', '#4b1f9e', '#3b3268'],
      ['#3b3268', '#ef2790', '#ffe9c9'],
    ];
    const by = {};
    B.forEach((b, i) => {
      by[b.id] = b;
      b.i = i;
      b.c = C[(i * 4 + ((i / 11) | 0)) % 11];
      let s = (b.id * 2654435761) >>> 0;
      b.rd = () => ((s = (s * 16807 + 11) % 2147483647), Math.abs(s) / 2147483647);
    });
    /* tapas: el dibujo sale del mood */
    function art(b) {
      const r = b.rd,
        s = b.c[1],
        t = b.c[2],
        o = b.c[0],
        k = b.m[0] || 'x';
      let g = '';
      if (k == 'd') {
        const q = r();
        if (q < 0.3)
          g = `<path d="M16 205q84 -84 168 0q-84 84 -168 0z" fill="${t}"/><circle cx="${80 + r() * 40}" cy="205" r="32" fill="${s == t ? o : s}"/>`;
        else if (q < 0.55)
          g = [60, 140]
            .map(
              (x) =>
                `<circle cx="${x}" cy="205" r="38" fill="${t}"/><circle cx="${x + q * 30 - 6}" cy="215" r="18" fill="${s == t ? o : s}"/>`,
            )
            .join('');
        else
          for (let i = 0; i < 5; i++) {
            const x = 32 + (i % 2) * 88 + r() * 30,
              y = 150 + i * 26;
            g += `<path d="M${x - 28} ${y}q28 -24 56 0q-28 24 -56 0z" fill="${t}"/><circle cx="${x + r() * 16 - 8}" cy="${y}" r="9" fill="${s == t ? o : s}"/>`;
          }
      } else if (k == 'm') {
        const x = 60 + r() * 80;
        g = `<circle cx="${x}" cy="180" r="${46 + r() * 16}" fill="${t}"/><path d="M0 300V232${Array.from({ length: 10 }, (_, i) => `L${i * 20 + 10} ${196 + r() * 56}L${i * 20 + 20} ${226 + r() * 20}`).join('')}V300z" fill="${s}"/>`;
      } else if (k == 'c') {
        const x = 40 + r() * 14;
        g = `<path d="M${x} 300V190L100 ${126 + r() * 20}L${200 - x} 190V300z" fill="${s}"/><path d="M84 300V${232 + r() * 14}a16 16 0 0 1 32 0V300z" fill="${o}"/><g fill="${t}"><rect x="${x + 12}" y="200" width="18" height="22"/><rect x="${170 - x}" y="200" width="18" height="22"/></g>`;
      } else if (k == 'r')
        for (let i = 7; i > 0; i--)
          g += `<ellipse cx="${100 + Math.sin(i + r()) * 9}" cy="${204 + Math.cos(i) * 7}" rx="${i * 16}" ry="${i * 12}" fill="${i % 2 ? s : o}" transform="rotate(${r() * 24 - 12} 100 204)"/>`;
      else if (k == 'f') {
        const n = 14;
        g =
          `<g transform="translate(${60 + r() * 80} 300)">` +
          Array.from(
            { length: n },
            (_, i) =>
              `<path d="M0 0L-9 -190L9 -190z" fill="${i % 2 ? s : t}" opacity="${i % 2 ? 1 : 0.28}" transform="rotate(${-90 + (i * 180) / (n - 1)})"/>`,
          ).join('') +
          `<circle r="52" fill="${s}"/></g>`;
      } else if (k == 'a') {
        const y = 190;
        g = `<path d="M100 ${y + 84}C20 ${y + 30} 34 ${y - 36} 74 ${y - 32}Q96 ${y - 28} 100 ${y - 6}Q104 ${y - 28} 126 ${y - 32}C166 ${y - 36} 180 ${y + 30} 100 ${y + 84}z" fill="${s}" transform="rotate(${r() * 30 - 15} 100 200)"/>`;
      } else if (k == 'p')
        g = `<g transform="rotate(${r() * 40 - 20} 100 205)"><rect x="89" y="240" width="22" height="80" rx="11" fill="${s}"/><circle cx="100" cy="196" r="56" fill="${s}"/><circle cx="100" cy="196" r="40" fill="${o}"/><path d="M100 176a13 13 0 0 1 7 24l5 22H88l5-22a13 13 0 0 1 7-24z" fill="${t}"/></g>`;
      else
        for (let i = 0; i < 6; i++)
          g += `<rect y="${150 + i * 26}" width="${60 + r() * 140}" height="14" fill="${s}"/>`;
      return `<svg viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`;
    }
    B.forEach((b) => {
      b.art = art(b);
    });
    const vars = (b) =>
      `--b:${b.c[0]};--t:${b.c[2]};--k:${/^#[0-9a-f]{6}$/.test(b.o) ? b.o : b.c[0] == '#3b3268' || b.c[0] == '#3b3268' ? b.c[1] : b.c[0]}`;
    function cover(b) {
      const w = Math.max(...b.t.split(/\s+/).map((x) => x.length)),
        n = b.t.length,
        z = Math.min(n < 13 ? 20 : n < 24 ? 15.5 : n < 40 ? 12 : 9.5, 84 / (w * 0.6));
      return `<span class="cv" style="${vars(b)};--z:${z.toFixed(1)}cqw">${b.art}<b>${esc(b.t)}</b><em>${esc(b.a)}</em>${b.img ? `<img alt="" loading="lazy" src="${esc(b.img)}" onload="this.classList.add('ok')" onerror="this.remove()">` : ''}</span>`;
    }
    const st = (n) => '★'.repeat(n | 0) + (n % 1 ? '½' : '');
    const mes = (d) => {
      const [y, m] = d.split('/');
      return (
        ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'][m - 1] + ' ' + y
      );
    };
    const GEN = 'dmpfarjkicgvho',
      gens = (b) => b.m.filter((k) => GEN.includes(k)),
      mds = (b) => b.m.filter((k) => !GEN.includes(k));
    const tags = (b, g = 99, n = 99) => etq([...gens(b).slice(0, g), ...mds(b).slice(0, n)]),
      etq = (ks) =>
        ks
          .map(
            (k) =>
              `<span class="tag${GEN.includes(k) ? ' gn' : ''}" style="--b:${M[k][1]};--f:${M[k][2]}">${M[k][0]}</span>`,
          )
          .join('');
    function ancha(b) {
      const g = b.g || 0,
        pg = g > 0 && g <= b.p ? g : 0,
        pc = pg && b.p ? Math.round((pg / b.p) * 100) : g > 0 && g <= 100 && !pg ? g : 0;
      const dia = (s) => new Date(s.replaceAll('/', '-') + 'T00:00'),
        dd = b.q ? Math.max(1, Math.floor((Date.now() - dia(b.q)) / 864e5)) : 0;
      const hace = !dd
        ? ''
        : dd < 2
          ? 'Lo empecé ayer'
          : dd < 45
            ? `Hace ${dd} días que lo tengo entre manos`
            : dd < 400
              ? `Hace ${Math.round(dd / 30)} meses que lo tengo entre manos`
              : 'Hace más de un año que lo tengo entre manos';
      let ritmo = '';
      if (dd && pg && pg < b.p) {
        const rest = (b.p - pg) / (pg / dd),
          fin = new Date(Date.now() + rest * 864e5);
        ritmo =
          rest < 3
            ? 'A este ritmo, lo termino en estos días'
            : `A este ritmo, lo termino en ${fin.toLocaleDateString('es-AR', { month: 'long' })}${fin.getFullYear() != new Date().getFullYear() ? ' de ' + fin.getFullYear() : ''}`;
      }
      const MO = [
        'left:-10%;top:10%;--r:-8deg',
        'right:-12%;top:44%;--r:6deg',
        'left:-6%;bottom:8%;--r:-3deg',
      ];
      return `<button class="cd an" data-id="${b.id}" style="${vars(b)};--g:-.6deg;--pc:${pc}" aria-label="${esc(b.t)}, de ${esc(b.a)}"><span class="cw">${cover(b)}</span><span class="ai"><span class="gs">${tags(b, 3, 0)}</span><span class="nt">${esc(b.t)}</span><span class="au">${esc(b.a)}</span>${b.z ? `<span class="zz">${esc(b.z)}</span>` : ''}<span class="tg">${tags(b, 0, 4)}</span>${hace ? `<span class="vv">${hace}.${ritmo ? ' ' + ritmo + '.' : ''}</span>` : ''}</span><span class="pg2"><span class="pcn">${pc ? pc + '<small>%</small>' : '—'}</span><span class="pt">${pg ? `Página ${pg} de ${b.p}` : pc ? 'Voy por ahí' : 'Recién empezado'}</span><span class="br"><i style="width:${pc}%"></i></span></span></button>`;
    }
    const LIBROS = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 914.06 668.59" class="libros" aria-hidden="true"><defs><clipPath id="lb-clip-0"><path clip-rule="nonzero" d="M 29 0.1 L 882 0.1 L 882 538 L 29 538 Z M 29 0.1 " /></clipPath><clipPath id="lb-clip-1"><path clip-rule="nonzero" d="M 60 559 L 850 559 L 850 668.0 L 60 668.0 Z M 60 559 " /></clipPath><clipPath id="lb-clip-2"><path clip-rule="nonzero" d="M 901 163 L 913.1 163 L 913.1 176 L 901 176 Z M 901 163 " /></clipPath></defs><g class="lb-blob"><g clip-path="url(#lb-clip-0)"><path fill="#b0e1f8" d="M 324.6 36.3 C 365.0 69.7 394.4 116.3 449.3 132.4 C 555.9 163.7 646.9 44.7 752.7 84 C 829.0 112.2 874.6 193.1 880.6 266.2 C 885.6 326.9 863.2 385.8 824.5 429.7 C 777.1 483.6 711.8 508.9 645.1 523.9 C 593.2 535.5 540.3 539.0 487.3 536.9 C 446.0 535.3 404.9 530.8 364.1 524.6 C 318.2 517.7 272.3 508.4 229.0 490.7 C 174.4 468.3 129.0 431.1 92.2 383.1 C 61.5 343.1 39.2 295.4 31.9 244.3 C 24.4 192.7 33.5 140.0 58.3 95.1 C 62.9 86.9 67.9 78.9 73.4 71.3 C 128.1 -5.6 251.0 -24.6 324.6 36.3 " /></g></g><g class="lb-ch c0"><path fill="#ffffff" d="M 846.1 216.9 L 836.9 203.4 L 827.5 216.9 L 814.1 226.1 L 827.6 235.4 L 836.9 248.9 L 846.1 235.4 L 859.6 226.1 L 846.1 216.9 " /></g><g class="lb-ch c1"><path fill="#ffffff" d="M 98.9 243.1 L 90.2 230.4 L 81.4 243.1 L 68.8 251.8 L 81.5 260.5 L 90.2 273.2 L 98.9 260.5 L 111.6 251.8 L 98.9 243.1 " /></g><g class="lb-ch c2"><path fill="#ffffff" d="M 299.5 107.4 L 293.1 98.1 L 286.7 107.4 L 277.5 113.7 L 286.8 120.1 L 293.1 129.4 L 299.5 120.1 L 308.8 113.7 L 299.5 107.4 " /></g><g class="lb-ch c0"><path fill="#ffffff" d="M 679.9 27.7 L 673.6 18.4 L 667.2 27.8 L 657.9 34.1 L 667.2 40.4 L 673.6 49.7 L 679.9 40.4 L 689.2 34.1 L 679.9 27.7 " /></g><g class="lb-ch c1"><path fill="#ffffff" d="M 112.9 460.5 L 106.6 451.2 L 100.1 460.5 L 90.9 466.9 L 100.2 473.2 L 106.6 482.5 L 112.9 473.2 L 122.2 466.9 L 112.9 460.5 " /></g><g class="lb-ch c2"><path fill="#ffffff" d="M 880.2 430.4 L 873.8 421.1 L 867.4 430.5 L 858.2 436.8 L 867.5 443.2 L 873.8 452.5 L 880.2 443.2 L 889.5 436.8 L 880.2 430.4 " /></g><g class="lb-nb n0"><path fill="#ffffff" d="M 609.7 122.5 L 892.9 122.5 C 890.4 114.1 887.1 106.1 882.7 98.3 C 878.3 90.6 871.8 83.4 863.2 79.2 C 856.7 76.0 849.2 74.6 841.7 74.0 C 815.4 71.9 788.2 79.3 767.9 94.3 C 763.8 97.3 759.5 100.9 754.1 101.6 C 745.0 102.8 737.5 95.8 729.0 92.9 C 721.6 90.4 712.9 91.0 706.1 94.6 C 701.0 97.3 696.6 101.7 690.6 102.3 C 682.9 103.0 676.6 97.0 669.4 94.5 C 661.7 91.9 652.5 93.6 646.6 98.5 C 643.0 101.5 640.8 105.4 637.4 108.6 C 631.1 114.6 619.0 122.5 609.7 122.5 " /></g><g class="lb-nb n1"><path fill="#ffffff" d="M 0 136.3 L 206.4 136.3 C 201.4 124.0 195.3 113.9 186.2 104.9 C 177.2 95.9 165.1 90.1 153.0 91.3 C 132.7 93.4 117.6 113.8 97.7 118.8 C 89.2 120.9 80.2 120.0 72.1 116.3 C 67.7 114.2 63.7 111.4 59.1 109.9 C 46.9 105.9 34.1 112.6 23.2 119.8 C 15.6 124.7 7.1 130.7 0 136.3 " /></g><g class="lb-nb n2"><path fill="#ffffff" d="M 651.9 354.3 L 899.6 354.3 C 893.7 341.0 886.3 330.1 875.5 320.4 C 864.6 310.6 850.1 304.3 835.6 305.6 C 811.3 307.9 793.1 330.0 769.3 335.4 C 759.1 337.7 748.2 336.7 738.5 332.7 C 733.3 330.4 728.4 327.3 722.9 325.7 C 708.3 321.4 692.9 328.7 679.8 336.4 C 670.7 341.8 660.5 348.2 651.9 354.3 " /></g><g class="lb-base"><path fill="#616abc" d="M 735.6 595.6 L 134.9 595.6 C 118.4 579.7 118.4 521.5 134.9 505.5 L 735.6 505.5 C 752.0 521.5 752.0 579.7 735.6 595.6 " /><path fill="#bdd1ee" d="M 573.9 583.1 L 296.5 583.1 C 284.7 571.6 284.7 529.5 296.5 518.0 L 573.9 518.0 C 585.8 529.5 585.8 571.6 573.9 583.1 " /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 6155.8 1626.1 L 6155.8 724.5 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 6263.6 1626.1 L 6263.6 724.5 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 6824.7 1626.1 L 6824.7 724.5 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 6932.5 1626.1 L 6932.5 724.5 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="#bdd1ee" d="M 673.8 583.1 L 633.5 583.1 L 633.5 518.0 L 673.8 518.0 L 673.8 583.1 " /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 1730.4 1626.1 L 1730.4 724.5 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 1838.2 1626.1 L 1838.2 724.5 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 2399.4 1626.1 L 2399.4 724.5 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 2507.2 1626.1 L 2507.2 724.5 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="#bdd1ee" d="M 231.8 583.1 L 191.4 583.1 L 191.4 518.0 L 231.8 518.0 L 231.8 583.1 " /><path fill="#ffffff" d="M 558.8 559.9 L 312.0 559.9 L 312.0 541.3 L 558.8 541.3 L 558.8 559.9 " /><path fill="#ffffff" d="M 705.3 489.1 L 143.8 489.1 C 152.9 472.8 154.0 434.7 143.8 421.1 L 705.3 421.1 C 717.3 433.2 717.3 477.1 705.3 489.1 " /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 1505.4 2248.4 L 6961.5 2248.4 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 1516.0 2130.8 L 6961.5 2130.8 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 1505.4 2013.3 L 6961.5 2013.3 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 1487.7 1895.7 L 6961.5 1895.7 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 1487.7 2366.0 L 6961.5 2366.0 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="#ef2790" d="M 725.0 404.5 L 143.4 404.5 C 138.9 404.5 135.1 407.7 135.1 411.6 C 135.1 416.9 140.1 421.1 146.3 421.1 L 705.3 421.1 C 717.3 433.2 717.3 477.1 705.3 489.1 L 146.3 489.1 C 140.1 489.1 135.1 493.4 135.1 498.6 C 135.1 502.6 138.9 505.7 143.4 505.7 L 725.0 505.7 C 730.9 505.7 735.7 501.6 735.7 496.6 L 735.7 413.7 C 735.7 408.6 730.9 404.5 725.0 404.5 " /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 7257.5 2492.5 L 7257.5 1724.9 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="#fabb19" d="M 581.2 516.1 L 554.0 499.0 L 526.7 516.1 L 526.7 442.7 L 581.2 442.7 L 581.2 516.1 " /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 5754.0 2199.0 L 5754.0 1639.1 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /></g><g class="lb-lean"><path fill="#5a73c1" d="M 757.7 149.6 L 873.8 567.9 C 861.1 583.8 803.0 599.9 784.0 592.9 L 667.8 174.5 C 680.5 158.7 738.6 142.5 757.7 149.6 " /><path fill="#bdd1ee" d="M 781.1 282.2 L 825.5 442.2 C 829.0 454.7 817.5 468.9 799.7 473.9 C 799.5 474.0 799.2 474.1 798.9 474.1 C 781.1 479.0 764.0 472.7 760.6 460.3 L 716.1 300.2 C 712.7 287.8 724.1 273.5 741.9 268.5 C 742.2 268.5 742.5 268.4 742.7 268.3 C 760.5 263.4 777.6 269.8 781.1 282.2 " /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 6919.0 4098.2 L 7818.6 4348.0 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 6898.2 4173.3 L 7797.8 4423.1 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 6789.7 4564.0 L 7689.3 4813.9 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 6768.8 4639.1 L 7668.4 4888.9 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="#bdd1ee" d="M 757.2 196.0 L 765.0 224.1 L 700.0 242.2 L 692.2 214.1 L 757.2 196.0 " /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 7774.8 1016.4 L 8674.4 1266.2 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 7753.9 1091.5 L 8653.5 1341.3 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 7645.5 1482.2 L 8545.0 1732.1 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 7624.6 1557.4 L 8524.2 1807.1 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="#bdd1ee" d="M 842.6 503.9 L 850.4 532.0 L 785.5 550.0 L 777.7 521.9 L 842.6 503.9 " /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 7652.7 4098.2 L 8270.2 1854.3 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /></g><g class="lb-open"><path fill="#ffffff" d="M 150.6 253.9 C 156.4 243.1 169.8 223.7 169.8 223.7 C 203.8 216.4 245.3 214.9 284.8 221.1 C 319.1 226.5 386.3 251.5 386.3 252.0 L 386.3 285.6 C 308.9 289.1 223.4 280.6 150.6 253.9 " /><path fill="#ffffff" d="M 619.3 276.6 C 613.5 265.8 618.9 254.3 618.9 254.3 C 585.0 247.1 534.2 251.1 500.3 251.1 C 465.1 251.1 381.3 249.9 381.3 250.4 L 381.3 285.6 C 458.7 289.1 546.6 303.2 619.3 276.6 " /><path fill="#fabb19" d="M 141.5 269.6 L 378.9 301.8 C 378.5 293.7 379.1 286.0 380.9 278.3 L 146.5 246.6 L 141.0 245.6 L 141.5 269.6 " /><path fill="#fabb19" d="M 626.1 300.4 L 382.9 301.8 C 383.2 293.7 382.7 286.0 380.9 278.3 L 625.3 276.6 L 626.1 300.4 " /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 1474.8 4048.9 C 1474.8 4048.9 3780.8 3739.7 3793.5 3739.7 C 3806.3 3739.7 6218.1 3759.0 6218.1 3759.0 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="#f9ad0f" d="M 394.8 287.5 C 394.8 295.2 388.6 301.4 380.9 301.4 C 373.2 301.4 367.0 295.2 367.0 287.5 C 367.0 279.8 373.2 278.3 380.9 278.3 C 388.6 278.3 394.8 279.8 394.8 287.5 " /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 3742.7 4132.1 C 3152.6 4362.2 2506.5 4421.8 1874.2 4404.9 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 3717.2 4070.4 C 3239.0 4183.1 2749.3 4284.8 2258.1 4299.3 C 2118.5 4303.4 1978.8 4303.6 1839.2 4299.7 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 3717.2 4024.0 C 3239.0 4136.6 2749.3 4200.7 2258.1 4215.2 C 2118.5 4219.4 1978.8 4219.5 1839.2 4215.6 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="#ffffff" d="M 386.5 261.4 C 368.6 228.2 333.8 202.6 298.7 188.7 C 263.7 174.8 225.9 169.7 188.3 166.2 C 184.3 169.7 178.9 173.8 177.2 178.8 C 254.9 185.3 327.6 210.3 386.5 261.4 " /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 3700.8 4249.8 C 3455.8 4506.4 3248.4 4613.1 2942.9 4730.6 C 2637.3 4848.1 2313.5 4909.5 1990.8 4964.9 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 3952.4 4108.9 L 6016.2 4108.9 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 3952.4 4048.9 L 6016.2 4048.9 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 3952.4 3988.9 L 6016.2 3988.9 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /></g><g class="lb-ant"><path fill="#4659b1" d="M 598.4 236.8 C 592.2 244.2 581.9 248.0 567.0 248.7 C 553.0 249.2 542.2 245.4 535.1 237.2 C 528.6 229.8 525.6 219.3 524.8 208.7 L 525.0 208.7 C 525.0 208.4 524.9 208.0 524.7 207.6 C 524.3 200.7 524.8 193.8 525.9 187.6 C 527.1 180.7 538.0 177.4 552.3 176.3 C 566.3 175.2 583.7 176.3 598.4 178.2 C 598.7 178.3 598.9 178.3 599.2 178.4 C 600.9 178.6 602.6 178.8 604.3 179.0 C 607.3 203.5 608.7 224.7 598.4 236.8 Z M 462.7 234.0 C 455.2 241.9 444.3 245.3 430.3 244.1 C 415.4 242.9 405.3 238.6 399.4 231.0 C 389.6 218.5 391.9 197.4 395.8 173.1 C 397.5 172.9 399.2 172.7 401.0 172.6 C 401.1 172.6 401.3 172.6 401.5 172.5 C 409.1 171.9 421.4 171.1 433.7 171.4 C 458.5 172.1 472.7 176.9 473.8 184.8 C 476.0 200.6 474.2 221.9 462.7 234.0 Z M 389.7 173.8 C 385.7 198.8 383.7 220.6 394.7 234.7 C 401.7 243.7 413.2 248.7 429.8 250.1 C 433.4 250.4 436.8 250.4 440.1 250.2 C 451.2 249.3 460.2 245.3 467.0 238.1 C 475.8 228.8 479.1 216.2 480.2 205.3 C 482.6 202.6 490.4 195.2 502.2 196.2 C 513.3 197.1 517.5 205.4 518.8 208.8 C 519.5 219.5 522.4 231.8 530.6 241.1 C 539.0 250.8 551.4 255.3 567.3 254.6 C 568.4 254.6 569.6 254.5 570.7 254.4 C 585.5 253.3 596.1 248.8 603.0 240.7 C 614.5 227.0 613.5 205.2 610.4 180.0 L 609.7 173.8 L 609.7 173.8 L 607.5 173.5 C 599.0 172.1 524.6 160.8 520.0 186.6 C 519.6 189 519.0 192.9 518.8 197.8 C 515.1 194.0 509.9 190.8 502.7 190.2 C 492.9 189.4 485.4 193.3 480.6 196.9 C 480.6 191.3 480.1 186.6 479.7 184.0 C 476.2 158.1 401.4 166.3 392.9 167.4 L 390.7 167.6 L 390.7 167.6 L 389.7 173.8 " /><path fill="#4659b1" d="M 609.7 205.6 L 386.9 196.6 L 386.7 201.5 L 416.6 202.8 C 411.2 209 410.8 219.6 410.9 224.1 L 413.4 224.1 L 415.9 224.2 L 415.9 223.9 C 415.8 217.5 417.0 209.3 420.9 205.5 C 422.6 203.8 424.6 203.1 427.1 203.2 L 552.7 208.3 C 555.3 208.4 557.3 209.3 558.8 211.0 C 562.3 215.1 562.9 223.4 562.3 229.8 L 562.3 230.1 L 567.2 230.3 C 567.7 225.9 568.1 215.3 563.3 208.7 L 609.5 210.6 L 609.7 205.6 " /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#ffffff" stroke-opacity="1" stroke-miterlimit="10" d="M 5927.6 4831.9 C 5912.7 4782.9 5724.9 4291.8 5724.9 4291.8 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#ffffff" stroke-opacity="1" stroke-miterlimit="10" d="M 5679.4 4831.9 C 5664.4 4782.9 5476.6 4291.8 5476.6 4291.8 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#ffffff" stroke-opacity="1" stroke-miterlimit="10" d="M 4625.4 4891.2 C 4610.5 4842.2 4422.7 4351.1 4422.7 4351.1 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#ffffff" stroke-opacity="1" stroke-miterlimit="10" d="M 4385.7 4907.7 C 4370.8 4858.7 4183.0 4367.6 4183.0 4367.6 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /></g><g class="lb-azul"><path fill="#616abc" d="M 116.6 300.5 L 638.4 300.5 L 638.4 404.3 L 116.6 404.3 C 111.1 404.3 106.6 398.2 106.6 390.8 L 106.6 314.0 C 106.6 306.6 111.1 300.5 116.6 300.5 " /><path fill="#d5d8f0" d="M 638.7 390.4 L 481.8 390.4 L 481.8 315.0 L 638.7 315.0 L 638.7 390.4 " /><path fill="#838bce" d="M 147.3 377.9 L 450.3 377.9 L 450.3 325.1 L 147.3 325.1 L 147.3 377.9 " /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 1226.2 3679.7 L 1226.2 2637.4 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 4706.2 3679.7 L 4706.2 2637.4 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 6394.3 3438.7 L 4834.8 3438.7 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 6394.3 3324.9 L 4834.8 3324.9 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 6394.3 3211.2 L 4834.8 3211.2 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 6394.3 3097.4 L 4834.8 3097.4 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 6394.3 2983.6 L 4834.8 2983.6 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 6394.3 2869.8 L 4834.8 2869.8 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 1440.3 2735.7 L 4561.8 2735.7 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /><path fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="#201635" stroke-opacity="1" stroke-miterlimit="10" d="M 1634.0 3281.4 C 1628.3 3225.4 1611.7 3069.1 1674.4 3036.7 C 1777.5 2983.6 1964.6 3165.1 2049.8 3207.8 C 2065.0 3215.4 2084.0 3222.1 2097.8 3212.4 C 2106.7 3206.2 2110.5 3195.1 2113.6 3184.8 C 2128.0 3136.5 2149.0 3077.9 2198.8 3070.4 C 2217.4 3067.5 2236.2 3073.1 2254.1 3078.8 C 2350.5 3109.4 2444.8 3146.9 2536.0 3190.8 C 2573.8 3209.0 2620.7 3227.9 2654.9 3203.5 C 2702.1 3169.7 2683.4 3080.1 2735.8 3054.9 C 2765.8 3040.4 2800.9 3057.5 2829.8 3074.2 C 2916.6 3124.2 3002.3 3176.6 3090.9 3223.3 C 3135.7 3246.9 3197.8 3293.9 3251.3 3279.0 C 3278.3 3271.5 3297.8 3247.8 3310.4 3222.8 C 3322.9 3197.7 3330.4 3170.3 3343.8 3145.7 C 3348.3 3137.3 3353.6 3129.2 3361.3 3123.7 C 3373.5 3114.9 3390.0 3114.3 3404.4 3118.3 C 3460.9 3134.2 3517.7 3175.2 3569.9 3201.8 C 3634.8 3234.8 3700.1 3267.0 3767.4 3294.7 C 3771.2 3296.3 3775.3 3297.9 3779.3 3297.2 C 3783.9 3296.4 3787.5 3293.0 3790.7 3289.6 C 3804.3 3275.0 3815.4 3258.0 3823.1 3239.6 C 3829.9 3223.6 3834.2 3206.6 3841.7 3191.0 C 3849.1 3175.3 3860.3 3160.5 3876.4 3153.7 C 3924.2 3133.6 4042.4 3234.4 4082.3 3259.6 C 4114.9 3280.1 4193.9 3353.3 4236.8 3328.6 C 4248.7 3321.7 4256.8 3310.0 4263.7 3298.2 C 4304.2 3229.1 4325.1 3136.8 4328.5 3057.1 " transform="matrix(0.0998973, 0, 0, -0.0998973, 0, 668.041782)" /></g><g class="lb-pt p0"><g clip-path="url(#lb-clip-2)"><path fill="#ef2790" d="M 913.1 169.5 C 913.1 172.8 910.4 175.4 907.1 175.4 C 903.9 175.4 901.2 172.8 901.2 169.5 C 901.2 166.2 903.9 163.6 907.1 163.6 C 910.4 163.6 913.1 166.2 913.1 169.5 " /></g></g><g class="lb-pt p0"><path fill="#fabb19" d="M 673.6 277.7 C 673.6 280.9 671.0 283.5 667.8 283.5 C 664.6 283.5 662.0 280.9 662.0 277.7 C 662.0 274.5 664.6 272.0 667.8 272.0 C 671.0 272.0 673.6 274.5 673.6 277.7 " /></g><g class="lb-pt p0"><path fill="#fabb19" d="M 898.7 504.2 C 898.7 507.4 896.1 510.0 892.9 510.0 C 889.8 510.0 887.2 507.4 887.2 504.2 C 887.2 501.1 889.8 498.5 892.9 498.5 C 896.1 498.5 898.7 501.1 898.7 504.2 " /></g><g class="lb-pt p0"><path fill="#616abc" d="M 146.4 192.1 C 146.4 195.0 144.0 197.5 141.0 197.5 C 138.1 197.5 135.6 195.0 135.6 192.1 C 135.6 189.1 138.1 186.7 141.0 186.7 C 144.0 186.7 146.4 189.1 146.4 192.1 " /></g><g class="lb-pt p3"><path fill="#616abc" d="M 305.1 641.7 C 305.1 644.7 302.7 647.1 299.8 647.1 C 296.8 647.1 294.4 644.7 294.4 641.7 C 294.4 638.7 296.8 636.3 299.8 636.3 C 302.7 636.3 305.1 638.7 305.1 641.7 " /></g></svg>`;
    const STK = [
      ['#f3be25', '#3b3268'],
      ['#ef2790', '#fff'],
      ['#bad9f3', '#3b3268'],
      ['#9fa4da', '#3b3268'],
      ['#3b3268', '#fff'],
      ['#f497a2', '#3b3268'],
    ];
    const rgb = (x) => {
      x = String(x || '#888888').replace('#', '');
      if (x.length == 3) x = [...x].map((c) => c + c).join('');
      return [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16) || 0);
    };
    const dist = (a, b) => {
      const [r1, g1, b1] = rgb(a),
        [r2, g2, b2] = rgb(b),
        r = (r1 + r2) / 2;
      return Math.sqrt(
        (2 + r / 256) * (r1 - r2) ** 2 + 4 * (g1 - g2) ** 2 + (2 + (255 - r) / 256) * (b1 - b2) ** 2,
      );
    };
    function stk(b) {
      const base = [b.o, b.c && b.c[0]].filter(Boolean);
      let m = STK[0],
        best = -1;
      for (const s of STK) {
        const d = Math.min(...base.map((x) => dist(s[0], x)));
        if (d > best) {
          best = d;
          m = s;
        }
      }
      return `background:${m[0]};color:${m[1]}`;
    }
    function card(b) {
      return `<button class="cd" data-id="${b.id}" style="${vars(b)};--g:${[-1.6, 0.9, -0.6, 1.7, -1][b.i % 5]}deg" aria-label="${esc(b.t)}, de ${esc(b.a)}"><span class="cw">${cover(b)}${b.v ? `<span class="stk" style="${stk(b)}">${esc(b.v)}</span>` : ''}</span><span class="gs">${tags(b, 2, 0)}</span><span class="nt">${esc(b.t)}</span><span class="au">${esc(b.a)}</span><span class="me">${b.s == 'read' ? st(b.r) : b.p + ' páginas'}</span><span class="tg">${tags(b, 0, 2)}</span></button>`;
    }
    /* biblioteca */
    let mood = '',
      gen = '',
      txt = '',
      y0 = 0;
    const L = B.filter((b) => b.s == 'read'),
      T = B.filter((b) => b.s == 'to-read'),
      sum = (a) => a.reduce((x, b) => x + b.p, 0),
      f = (n) => n.toLocaleString('es-AR');
    const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const ok = (b) =>
      (!mood || b.m.includes(mood)) &&
      (!gen || b.m.includes(gen)) &&
      (!txt || norm(b.t + ' ' + b.a).includes(norm(txt)));
    // sin movimiento por más de OLVIDO días, un libro empezado baja a Olvidados
    // meta del desafío de cada año (cantidad de libros)
    const DESAFIO = window.YOLEO ? window.YOLEO_DESAFIO || {} : { 2026: 20 };
    const OLVIDO = 30,
      vivo = (b) => Date.now() - new Date((b.u || b.e).replaceAll('/', '-') + 'T00:00') < OLVIDO * 864e5;
    const G = [
      ['Leyendo', (b) => b.s == 'currently-reading' && vivo(b)],
      ['Pendientes', (b) => b.s == 'to-read'],
    ];
    [...new Set(L.map((b) => (b.d || '').slice(0, 4)))]
      .sort()
      .reverse()
      .forEach((y) =>
        G.push([
          y ? 'Leídos en ' + y : 'Leídos quién sabe cuándo',
          (b) => b.s == 'read' && (b.d || '').slice(0, 4) == y,
        ]),
      );
    /* telarañas */
    function tela(n, k) {
      let g = '';
      const p = (i, r) => {
        const a = ((i / n) * Math.PI) / 2;
        return [(Math.cos(a) * r).toFixed(1), (Math.sin(a) * r).toFixed(1)];
      };
      for (let i = 0; i <= n; i++) g += `M0 0L${p(i, i % 2 ? 196 : 180)}`;
      for (let j = 1; j <= k; j++) {
        const R = 170 * Math.pow(j / k, 1.15);
        for (let i = 0; i < n; i++) g += `M${p(i, R)}Q${p(i + 0.5, R * 0.84)} ${p(i + 1, R)}`;
      }
      return `<svg viewBox="0 0 200 200" aria-hidden="true"><path d="${g}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`;
    }
    const TELAS = `<div class="tl">${tela(6, 7)}</div><div class="tl de">${tela(5, 6)}</div><div class="bi" aria-hidden="true"><svg viewBox="0 0 60 50"><g fill="none" stroke="#f3d9ea" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M24 24L12 14L5 22M23 27L8 25L3 35M24 30L12 34L9 45M36 24L48 14L55 22M37 27L52 25L57 35M36 30L48 34L51 45"/></g><circle cx="30" cy="28" r="12" fill="#f3d9ea"/><circle cx="26" cy="29" r="2.6" fill="#2a2349"/><circle cx="34" cy="29" r="2.6" fill="#2a2349"/></svg></div>`;
    document.documentElement.style.setProperty(
      '--tela',
      `url("data:image/svg+xml,${encodeURIComponent(tela(5, 6).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace('currentColor', '#fff'))}")`,
    );
    /* mis números */
    let anio = String(new Date().getFullYear());
    let NA = [],
      modo = 'viaje';
    try {
      modo = localStorage.getItem('mlModo') || 'viaje';
    } catch (e) {}
    const MESES = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
    function numeros() {
      const L = B.filter((b) => b.s == 'read'),
        todo = anio == 'todo',
        A = todo ? L : L.filter((b) => (b.d || '').startsWith(anio));
      const anios = [...new Set(L.map((b) => (b.d || '').slice(0, 4)).filter(Boolean))].sort().reverse();
      const meta = DESAFIO[anio],
        pg = A.reduce((n, b) => n + b.p, 0),
        R = A.filter((b) => b.r),
        pr = R.length ? R.reduce((n, b) => n + b.r, 0) / R.length : 0,
        f1 = (n) => n.toLocaleString('es-AR', { maximumFractionDigits: 1 });
      const ord = [...A].sort((x, y) => (y.d || '').localeCompare(x.d || ''));
      let de;
      if (todo)
        de = `<h3>Todo lo que leí</h3><div class="big">${A.length}<small>libros</small></div><p class="sub">desde ${anios.at(-1)}, sin parar</p>`;
      else {
        const hoy = new Date(),
          fin = new Date(+anio, 11, 31),
          dias = Math.max(0, Math.ceil((fin - hoy) / 864e5)),
          act = +anio == hoy.getFullYear();
        de = meta
          ? `<h3>Desafío ${anio}</h3><div class="big">${A.length}<small>de ${meta}</small></div><div class="bar"><i style="width:${Math.min(100, (A.length / meta) * 100)}%"></i></div><p class="sub">${A.length >= meta ? `¡Cumplido${A.length > meta ? `, y ${A.length - meta} de yapa` : ''}!` : act ? `Faltan ${meta - A.length} y quedan ${dias} días. Se puede.` : `Me quedaron debiendo ${meta - A.length}.`}</p>`
          : `<h3>En ${anio}</h3><div class="big">${A.length}<small>libros</small></div><p class="sub">Ese año leí sin presión.</p>`;
      }
      const hue = !todo && meta ? Math.max(0, meta - A.length) : 0;
      de += `<div class="ps2">${[...ord]
        .reverse()
        .map(
          (b) =>
            `<button class="mini" data-id="${b.id}" title="${esc(b.t)}" aria-label="${esc(b.t)}">${cover(b)}</button>`,
        )
        .join(
          '',
        )}${Array.from({ length: hue }, () => `<span class="hue" aria-hidden="true">?</span>`).join('')}</div>`;
      const hs = [5, 4, 3, 2, 1].map((n) => [n, R.filter((b) => Math.floor(b.r) == n).length]),
        hm = Math.max(1, ...hs.map((x) => x[1]));
      const mc = Array(12).fill(0);
      A.forEach((b) => {
        if (b.d) mc[+b.d.slice(5, 7) - 1]++;
      });
      const mm = Math.max(1, ...mc),
        pico = mc.indexOf(Math.max(...mc));
      const gc = {};
      A.forEach((b) => b.m.filter((k) => GEN.includes(k)).forEach((k) => (gc[k] = (gc[k] || 0) + 1)));
      const gs = Object.entries(gc)
          .sort((x, y) => y[1] - x[1])
          .slice(0, 5),
        gm = Math.max(1, ...gs.map((x) => x[1]));
      const au = {};
      A.forEach((b) => (au[b.a] = (au[b.a] || 0) + 1));
      const ta = Object.entries(au).sort((x, y) => y[1] - x[1])[0],
        rep = ta && ta[1] > 1;
      const lar = [...A].sort((x, y) => y.p - x.p)[0],
        cor = [...A].filter((b) => b.p).sort((x, y) => x.p - y.p)[0];
      const fila = (t, n, m, c) =>
        `<div><span>${t}</span><span class="bar"><i style="width:${(n / m) * 100}%;${c ? `background:${c}` : ''}"></i></span><b>${n}</b></div>`;
      const prev = L.filter((b) => (b.d || '').startsWith(String(+anio - 1)) && b.r),
        pp = prev.length ? prev.reduce((n, b) => n + b.r, 0) / prev.length : 0;
      const hoy = new Date(),
        dd = todo
          ? 0
          : +anio == hoy.getFullYear()
            ? Math.max(1, Math.ceil((hoy - new Date(+anio, 0, 1)) / 864e5))
            : 365;
      const mini = (b, k) =>
        `<button class="mini" data-id="${b.id}" title="${esc(b.t)}" aria-label="${esc(b.t)}"${k != null ? ` style="--k:${k}"` : ''}>${cover(b)}</button>`;
      const ROT = [-2.5, 2, -1.5, 3, -2, 1.5, -3, 2.5];
      let n = 0;
      const pc = (cls, st, body) =>
        `<div class="pc ${cls}" style="--i:${n};--r:${ROT[n++ % 8]}deg;${st}">${body}</div>`;
      const MES = [
        'enero',
        'febrero',
        'marzo',
        'abril',
        'mayo',
        'junio',
        'julio',
        'agosto',
        'septiembre',
        'octubre',
        'noviembre',
        'diciembre',
      ];
      const caja = (c, b) => `<div class="nc ${c}">${b}</div>`;
      const izq = [
        todo
          ? caja(
              'mm',
              `<h3>Año por año</h3><div class="ms" style="--n:${anios.length}">${[...anios]
                .reverse()
                .map((y) => {
                  const n = L.filter((b) => (b.d || '').startsWith(y)).length,
                    m = Math.max(...anios.map((z) => L.filter((b) => (b.d || '').startsWith(z)).length));
                  return `<div><b>${n}</b><i style="height:${(n / m) * 78}%"></i><span>${y}</span></div>`;
                })
                .join('')}</div>`,
            )
          : caja(
              'mm',
              `<h3>Mes a mes${Math.max(...mc) ? ` · en ${MES[pico]} no paré` : ''}</h3><div class="ms">${mc.map((n, i) => `<div class="${n && i == pico ? 'pi' : ''}"><b>${n || ''}</b><i style="height:${(n / mm) * 78}%"></i><span>${MESES[i]}</span></div>`).join('')}</div>`,
            ),
        `<div class="par">${caja('', `<h3>Cómo reparto las estrellitas</h3><div class="hs" style="--lw:5.6em">${hs.map(([n, c]) => fila('★'.repeat(n), c, hm)).join('')}</div>`)}${caja('', `<h3>${todo ? 'Lo que más leo' : 'Lo que más leí'}</h3><div class="hs">${gs.map(([k, c]) => fila(M[k][0], c, gm, M[k][1] == '#3b3268' || M[k][1] == '#3b3268' ? '' : M[k][1])).join('') || '<p>Sin datos.</p>'}</div>`)}</div>`,
      ].join('');
      const cards = [
        pc(
          'ti',
          '--c:#3b3268;--f:#ffe9c9',
          `<span>Páginas que me comí</span><b>${f1(pg)}</b><small>${dd ? `unas ${f1(pg / dd)} por día, sin darme cuenta` : A.length ? `${f1(pg / A.length)} por libro, más o menos` : ''}</small>`,
        ),
        pc(
          'ti',
          '--c:#ef2790;--f:#3b3268',
          `<span>Lo que les pongo, en promedio</span><b>${pr ? f1(pr) + ' ★' : '—'}</b><small>${!todo && pp && pr && f1(pr) != f1(pp) ? `${pr < pp ? 'Más exigente' : 'Más buena'} que en ${+anio - 1}, cuando era ${f1(pp)}` : `entre ${R.length} libros puntuados`}</small>`,
        ),
        pc(
          'ti',
          '--c:#f7a8c8;--f:#3b3268',
          rep
            ? `<span>A quien más volví</span><div class="ab">${A.filter((b) => b.a == ta[0])
                .slice(0, 4)
                .map((b, k) => mini(b, k))
                .join(
                  '',
                )}</div><b class="tx">${esc(ta[0])}</b><small>${ta[1]} libros. Ya es una relación.</small>`
            : `<span>A quien más volví</span><b class="tx">A nadie</b><small>Picoteé de todo un poco.</small>`,
        ),
        lar
          ? pc(
              'ti cn',
              '--c:#bad9f3;--f:#3b3268',
              `<div class="tp">${mini(lar)}</div><span>El ladrillo</span><b>${lar.p}</b><small>páginas de <button class="lk" data-id="${lar.id}">${esc(lar.t)}</button></small>`,
            )
          : '',
        cor && cor != lar
          ? pc(
              'ti cn',
              '--c:#f3be25;--f:#3b3268',
              `<div class="tp">${mini(cor)}</div><span>El que leí en un suspiro</span><b>${cor.p}</b><small>páginas nomás: <button class="lk" data-id="${cor.id}">${esc(cor.t)}</button></small>`,
            )
          : '',
      ];
      const etq = (y) => (y == 'todo' ? 'siempre' : y);
      NA = A;
      const hdr = `<div class="nh"><h1 id="nut" class="vh">Mis números</h1><div class="lbw">${LIBROS}</div><div class="fb nfb"><p class="fr">Mis números de <button class="bk2" id="ya" aria-expanded="false" aria-controls="yap">${etq(anio)}</button></p><div class="pl" id="yap" role="group" aria-label="Año" hidden>${[...anios, 'todo'].map((y) => `<button data-an="${y}" aria-pressed="${y == anio}" style="--b:#3b3268;--f:#fff">${y == 'todo' ? 'Siempre' : y}</button>`).join('')}</div></div><p class="nres">${A.length == 1 ? '1 libro' : A.length + ' libros'} · ${f1(pg)} páginas${pr ? ` · ${f1(pr)} ★ de promedio` : ''}</p><div class="modo" role="group" aria-label="Cómo ver los números"><button data-modo="viaje" aria-pressed="${modo == 'viaje'}">Como un viaje</button><button data-modo="compacto" aria-pressed="${modo == 'compacto'}">Todo junto</button></div></div>`;
      if (!A.length)
        return `<section class="nu mundo" id="nu" aria-labelledby="nut">${hdr}<div class="nx vac"><p class="no">Ese año no hay libros terminados.</p></div></section>`;
      if (modo == 'compacto')
        return `<section class="nu mundo" id="nu" aria-labelledby="nut">${hdr}<div class="nx"><div class="izq"><div class="nc de${todo ? ' to' : ''}">${de}</div>${izq}</div><div class="pila">${cards.join('')}</div></div></section>`;
      /* modo viaje */
      const D = (k) => {
        const S = [
          ['✦', 0],
          ['●', 1],
          ['◆', 2],
          ['✦', 3],
          ['●', 4],
        ];
        return `<span class="dec" aria-hidden="true">${S.map(([c, i]) => `<i class="d${(k + i) % 5}" style="--x:${((k * 37 + i * 23) % 92) + 2}%;--y:${((k * 53 + i * 31) % 84) + 6}%;--t:${3 + ((k + i) % 4)}s">${c}</i>`).join('')}</span>`;
      };
      // los fondos de cada capítulo cambian con la paleta (variables --c0 a --c6)
      const BGS = ['#ffe1ee', '#fdedb6', '#d5d8f0', '#fcd7da', '#d3ecfa', '#ecdcf4', '#ffd3e6'].map(
        (c, i) => `var(--c${i}, ${c})`,
      );
      let cn = 0;
      const cap = (tit, sub, viz, cls = '') => {
        cn++;
        return `<section class="cap ${cls}${cn % 2 ? '' : ' alt'}" style="--bg:${BGS[(cn - 1) % BGS.length]};--z:${cn}"><div class="ctx"><span class="nro ceja">Capítulo ${String(cn).padStart(2, '0')}</span><h2 class="cf">${tit}</h2>${sub ? `<p class="cs">${sub}</p>` : ''}</div><div class="viz">${viz}</div></section>`;
      };
      const em = (x) => `<em>${x}</em>`;
      const caps = [];
      // 1. cuántos
      const portadas = `<div class="muro">${[...ord]
        .reverse()
        .map(
          (b, k) =>
            `<button class="mini" data-id="${b.id}" title="${esc(b.t)}" aria-label="${esc(b.t)}" style="--k:${k}">${cover(b)}</button>`,
        )
        .join(
          '',
        )}${Array.from({ length: hue }, (_, k) => `<span class="hue" style="--k:${A.length + k}" aria-hidden="true">?</span>`).join('')}</div>`;
      const subDe = todo
        ? `desde ${anios.at(-1)}, sin parar`
        : meta
          ? A.length >= meta
            ? `¡Desafío de ${meta} cumplido${A.length > meta ? `, y ${A.length - meta} de yapa` : ''}!`
            : `El desafío era ${meta}. ${+anio == new Date().getFullYear() ? `Faltan ${meta - A.length}. Se puede.` : `Me quedaron debiendo ${meta - A.length}.`}`
          : 'Ese año leí sin presión.';
      caps.push(
        cap(
          `${todo ? 'Desde que llevo la cuenta leí' : `En ${anio} leí`} ${em(`<b data-cuenta="${A.length}">${A.length}</b> libros`)}`,
          subDe,
          portadas,
          'c-muro',
        ),
      );
      // 2. páginas: pila de lomos
      const tot = Math.max(1, pg),
        alto = todo ? 560 : 380;
      const pila = `<div class="lomos" style="--h:${alto}px">${[...ord].map((b, k) => `<button class="lomo" data-id="${b.id}" title="${esc(b.t)} · ${b.p} páginas" aria-label="${esc(b.t)}, ${b.p} páginas" style="--g:${Math.max(3, (b.p / tot) * alto).toFixed(1)}px;--c:${b.o || '#9fa4da'};--k:${k};--w:${78 + (b.id % 7) * 3}%"><span>${esc(b.t)}</span></button>`).join('')}</div>`;
      caps.push(
        cap(
          `Eso son ${em(`<b data-cuenta="${pg}">${f1(pg)}</b> páginas`)}`,
          dd
            ? `Unas ${f1(pg / dd)} por día, sin darme cuenta.`
            : `Unas ${f1(pg / A.length)} por libro, más o menos.`,
          '',
          'solo',
        ),
      );
      // 3. mes a mes
      if (todo) {
        const ys = [...anios].reverse(),
          cs = ys.map((y) => L.filter((b) => (b.d || '').startsWith(y)).length),
          mx = Math.max(...cs),
          top = ys[cs.indexOf(mx)];
        caps.push(
          cap(
            `Mi año más lector fue ${em(top)}`,
            `${mx} libros. Tocá una barra para ver cuáles.`,
            `<div class="barras" style="--n:${ys.length}">${ys.map((y, i) => `<button data-f="y:${y}" class="${y == top ? 'pi' : ''}" style="--v:${cs[i] / mx}"><b>${cs[i]}</b><i></i><span>${y}</span></button>`).join('')}</div><div class="caj" hidden></div>`,
            'c-mes',
          ),
        );
      } else if (Math.max(...mc)) {
        caps.push(
          cap(
            `Mi mes más lector fue ${em(MES[pico])}`,
            `${mc[pico]} libros. Tocá una barra para ver cuáles.`,
            `<div class="barras">${mc.map((n, i) => `<button data-f="m:${i + 1}" class="${n && i == pico ? 'pi' : ''}" style="--v:${n / mm}" ${n ? '' : 'disabled'}><b>${n || ''}</b><i></i><span>${MESES[i]}</span></button>`).join('')}</div><div class="caj" hidden></div>`,
            'c-mes',
          ),
        );
      }
      // 4. largo y corto
      if (lar && cor && cor != lar) {
        const sc = (b) => Math.max(0.5, b.p / lar.p);
        caps.push(
          cap(
            `El ladrillo fue ${em(esc(lar.t))}`,
            `${lar.p} páginas. Y el que leí en un suspiro, ${esc(cor.t)}: ${cor.p}.`,
            `<div class="duelo"><button class="dl" data-id="${lar.id}" style="--s:1">${cover(lar)}<span>${lar.p} pág.</span></button><button class="dl" data-id="${cor.id}" style="--s:${sc(cor).toFixed(2)}">${cover(cor)}<span>${cor.p} pág.</span></button></div>`,
            'c-duelo',
          ),
        );
      }
      // 5. autor
      if (rep) {
        const ls = A.filter((b) => b.a == ta[0]);
        caps.push(
          cap(
            `Volví ${em(ta[1] + ' veces')} a ${esc(ta[0])}`,
            `Ya es una relación.`,
            `<div class="abanico">${ls
              .slice(0, 5)
              .map(
                (b, k) =>
                  `<button class="mini" data-id="${b.id}" title="${esc(b.t)}" aria-label="${esc(b.t)}" style="--k:${k};--n:${Math.min(5, ls.length)}">${cover(b)}</button>`,
              )
              .join('')}</div>`,
            'c-autor',
          ),
        );
      }
      // 6. estrellas
      if (R.length) {
        caps.push(
          cap(
            `Les puse ${em(f1(pr) + ' ★')} de promedio`,
            !todo && pp && f1(pr) != f1(pp)
              ? `${pr < pp ? 'Más exigente' : 'Más buena'} que en ${+anio - 1}, cuando era ${f1(pp)}. Tocá una fila para ver los libros.`
              : `Entre ${R.length} libros puntuados. Tocá una fila para ver cuáles.`,
            `<div class="filas">${hs.map(([s, c]) => `<button data-f="r:${s}" style="--v:${c / hm}" ${c ? '' : 'disabled'}><span class="st">${'★'.repeat(s)}<s>${'★'.repeat(5 - s)}</s></span><i></i><b>${c}</b></button>`).join('')}</div><div class="caj" hidden></div>`,
            'c-est',
          ),
        );
      }
      // 7. géneros
      if (gs.length) {
        caps.push(
          cap(
            `Lo que más leí fue ${em(bajo(gs[0][0]))}`,
            `${gs[0][1]} libros. Tocá un género para ver cuáles.`,
            `<div class="nube">${(() => {
              const o = [];
              gs.forEach((g, i) => (i % 2 ? o.push(g) : o.unshift(g)));
              const RO = [-5, 3, -2, 6, -4, 2, -6, 4, -3, 5];
              return o
                .map(
                  ([k, c], i) =>
                    `<button data-f="g:${k}" style="--s:${Math.sqrt(c / gm).toFixed(3)};--r:${RO[i % RO.length]}deg;--gb:${M[k][1]};--gc:${M[k][2]};--i:${i}">${M[k][0]}<b>${c}</b></button>`,
                )
                .join('');
            })()}</div><div class="caj" hidden></div>`,
            'c-gen',
          ),
        );
      }
      // cierre
      caps.push(
        `<section class="cap fin" style="--bg:var(--cfin, #bad9f3);--z:${cn + 1}"><div class="ctx"><span class="finav"><svg viewBox="${window.CUERPO_VB || '595 -12 220 220'}" aria-hidden="true"><use href="#cuerpo"/></svg></span><h2 class="cf">¿Y ${em('ahora')}?</h2><p class="cs">El próximo capítulo está en la pila.</p><div class="fin-b"><a class="vr" href="#biblioteca">Ir a la biblioteca</a><button class="vr2" data-modo="compacto">Ver todo junto</button></div></div></section>`,
      );
      return `<section class="nu mundo" id="nu" aria-labelledby="nut">${hdr}<div class="nx vj"><div class="riel" aria-hidden="true"><span class="sen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5.5c3-1.2 6-1 9 1 3-2 6-2.2 9-1v13c-3-1.2-6-1-9 1-3-2-6-2.2-9-1z"/><path d="M12 6.5v13"/></svg></span></div>${caps.join('')}</div></section>`;
    }
    G.push(['Olvidados', (b) => b.s == 'currently-reading' && !vivo(b)]);
    function shelves() {
      let h = (mood || gen || txt ? [G[1], G[0], ...G.slice(2)] : G)
        .map(([t, q]) => {
          const a = B.filter((b) => q(b) && ok(b));
          if (t.startsWith('Leídos en')) a.sort((x, z) => z.d.localeCompare(x.d));
          return a.length
            ? `<section class="sh${t == 'Olvidados' ? ' olv' : ''}">${t == 'Olvidados' ? TELAS : ''}<header>${t == 'Leyendo' ? `<h2>Leyendo ahora${a.length > 1 ? `<small>${a.length}</small>` : ''}</h2>` : `<h2>${t}<small>${a.length}</small></h2>`}${a.length > 4 ? '<button class="ar" data-x="-1" aria-label="Anteriores">←</button><button class="ar" data-x="1" aria-label="Siguientes">→</button>' : ''}</header><div class="rw${t == 'Leyendo' ? ' rw-an' : ''}">${a.map(t == 'Leyendo' ? ancha : card).join('')}</div></section>`
            : '';
        })
        .join('');
      $('sv').innerHTML =
        h ||
        `<p class="no"><span class="noav"><svg viewBox="${window.CUERPO_VB || '595 -12 220 220'}" aria-hidden="true"><use href="#cuerpo"/></svg></span>No hay ninguno así. Todavía.</p>`;
      requestAnimationFrame(flechas);
      frase();
    }
    const flechas = () =>
      document.querySelectorAll('#sv .sh,#fc .sh').forEach((h) => {
        const w = h.querySelector('.rw');
        if (!w.clientWidth) return;
        h.querySelectorAll('.ar').forEach(
          (a) => (a.style.visibility = w.scrollWidth > w.clientWidth + 4 ? '' : 'hidden'),
        );
      });
    addEventListener('resize', flechas);
    addEventListener('hashchange', () => setTimeout(flechas, 60));
    if (window.ResizeObserver) new ResizeObserver(() => flechas()).observe($('sv'));
    /* filtro: una frase para completar */
    const MOO = Object.keys(M).filter((k) => !GEN.includes(k)),
      bajo = (k) => (M[k][0].startsWith('LGBT') ? M[k][0] : M[k][0].toLowerCase());
    function frase() {
      for (const [bt, k, vacio] of [
        ['bg', gen, 'de todo'],
        ['bm', mood, 'lo que pinte'],
      ]) {
        const e = $(bt);
        e.textContent = k ? bajo(k) : vacio;
        e.classList.toggle('si', !!k);
        if (k) e.style.cssText = `--b:${M[k][1]};--f:${M[k][2]}`;
      }
      const cuantos = (k, es) =>
        B.filter(
          (b) =>
            b.m.includes(k) &&
            (es == 'g' ? !mood || b.m.includes(mood) : !gen || b.m.includes(gen)) &&
            (!txt || norm(b.t + ' ' + b.a).includes(norm(txt))),
        ).length;
      const pin = (ks, es, act, todo) =>
        `<button data-k="" aria-pressed="${!act}" style="--b:#3b3268;--f:#fff">${todo}</button>` +
        ks
          .map((k) => {
            const n = cuantos(k, es);
            return `<button data-k="${k}" aria-pressed="${k == act}" ${n || k == act ? '' : 'disabled'} title="${window.YOLEO ? 'Incluye' : 'En Hardcover'}: ${M[k][3]}" style="--b:${M[k][1]};--f:${M[k][2]}">${M[k][0]}<small>${n}</small></button>`;
          })
          .join('');
      $('mg').innerHTML = pin([...GEN], 'g', gen, 'De todo');
      $('md').innerHTML = pin(MOO, 'm', mood, 'Lo que pinte');
      const n = B.filter(ok).length;
      $('cu').innerHTML =
        mood || gen || txt
          ? `<button id="li">Empezar de nuevo</button><button class="vr">Ver ${n == 1 ? '1 libro' : n + ' libros'} <span aria-hidden="true">↓</span></button>`
          : '';
      $('cu').hidden = !(mood || gen || txt);
    }
    const flot = document.createElement('div');
    flot.className = 'flot';
    flot.append($('mg'), $('md'));
    document.body.append(flot);
    const ubica = () =>
      flot.style.setProperty(
        '--pt',
        document.querySelector('.portada .fb').getBoundingClientRect().bottom + 10 + 'px',
      );
    flot.addEventListener('keydown', (e) => {
      if (e.key == 'Escape') {
        const a = $('mg').hidden ? 'bm' : 'bg';
        abrir('');
        $(a).focus();
      }
    });
    addEventListener(
      'scroll',
      () => {
        if (!$('mg').hidden || !$('md').hidden) {
          if (scrollY > innerHeight * 0.3) abrir('');
          else ubica();
        }
      },
      { passive: true },
    );
    addEventListener('click', (e) => {
      if ((!$('mg').hidden || !$('md').hidden) && !e.target.closest('.flot,.fb')) abrir('');
    });
    function alLibro() {
      const t = document.querySelector('#lib>.top');
      ir(
        t.getBoundingClientRect().top +
          scrollY -
          parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--barra')) -
          12,
        true,
      );
    }
    function abrir(q) {
      ubica();
      for (const [b, p] of [
        ['bg', 'mg'],
        ['bm', 'md'],
      ]) {
        const si = p == q && $(p).hidden;
        $(p).hidden = !si;
        $(b).setAttribute('aria-expanded', si);
      }
    }
    $('bg').onclick = () => abrir('mg');
    $('bm').onclick = () => abrir('md');
    document.querySelector('.fb').addEventListener('keydown', (e) => {
      if (e.key == 'Escape') {
        const a = $('mg').hidden ? 'bm' : 'bg';
        abrir('');
        $(a).focus();
      }
    });
    for (const [p, bt] of [
      ['mg', 'bg'],
      ['md', 'bm'],
    ])
      $(p).onclick = (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        const k = b.dataset.k;
        if (p == 'mg') gen = gen == k ? '' : k;
        else mood = mood == k ? '' : k;
        abrir('');
        shelves();
        $(bt).focus({ preventScroll: true });
        if (gen && mood) setTimeout(alLibro, 250);
      };
    $('cu').onclick = (e) => {
      if (e.target.closest('.vr')) {
        const t = document.querySelector('#lib>.top');
        alLibro();
        return;
      }
      if (e.target.id != 'li') return;
      mood = gen = txt = '';
      $('bq').value = '';
      buscar(false);
      abrir('');
      shelves();
    };
    const ancho = { matches: true };
    const buscar = (si) => {
      document.querySelector('.fi').classList.toggle('ab', si);
      $('lu').setAttribute('aria-expanded', si);
      $('bq').tabIndex = si || ancho.matches ? 0 : -1;
      if (si) $('bq').focus();
    };
    $('lu').onclick = () => {
      if (ancho.matches) return $('bq').focus();
      const si = !document.querySelector('.fi').classList.contains('ab');
      if (!si && txt) {
        txt = '';
        $('bq').value = '';
        shelves();
      }
      buscar(si);
    };
    $('bq').onkeydown = (e) => {
      if (e.key == 'Enter') {
        const t = document.querySelector('#lib>.top');
        alLibro();
      }
      if (e.key == 'Escape') {
        e.preventDefault();
        txt = '';
        $('bq').value = '';
        shelves();
        buscar(false);
        $('lu').focus();
      }
    };
    buscar(false);
    const cuenta = () => {
      const n = document.querySelectorAll('#sv .cd').length;
      $('bqn').textContent = txt ? (n == 1 ? '1 libro' : n + ' libros') : '';
      document.querySelector('#lib .fi').classList.toggle('lleno', !!txt);
    };
    $('bq').oninput = (e) => {
      txt = e.target.value.trim();
      if (!$('lib').hidden) {
        shelves();
        cuenta();
      } else {
        location.hash = 'biblioteca';
        setTimeout(() => {
          shelves();
          cuenta();
        }, 50);
      }
    };
    $('nv').onclick = (e) => {
      const mo = e.target.closest('[data-modo]');
      if (mo) {
        modo = mo.dataset.modo;
        try {
          localStorage.setItem('mlModo', modo);
        } catch (x) {}
        $('nv').innerHTML = numeros();
        pega();
        vivo2();
        const t = $('nv').querySelector('.modo');
        if (t && mo.classList.contains('vr2')) ir(t.getBoundingClientRect().top + scrollY - 120, true);
        return;
      }
      const fb = e.target.closest('[data-f]');
      if (fb) {
        const [k, v] = fb.dataset.f.split(':'),
          cj = fb.closest('.viz,.nc').querySelector('.caj');
        const ya2 = fb.getAttribute('aria-pressed') == 'true';
        fb.parentElement.querySelectorAll('[data-f]').forEach((x) => x.setAttribute('aria-pressed', 'false'));
        if (!cj) return;
        if (ya2) {
          cj.hidden = true;
          return;
        }
        const L2 =
          k == 'y'
            ? B.filter((b) => b.s == 'read' && (b.d || '').startsWith(v))
            : NA.filter((b) =>
                k == 'm'
                  ? +(b.d || '').slice(5, 7) == +v
                  : k == 'r'
                    ? Math.floor(b.r) == +v
                    : b.m.includes(v),
              );
        fb.setAttribute('aria-pressed', 'true');
        cj.hidden = false;
        cj.innerHTML = `<p>${L2.length == 1 ? '1 libro' : L2.length + ' libros'}</p><div>${L2.map((b) => `<button class="mini" data-id="${b.id}" title="${esc(b.t)}" aria-label="${esc(b.t)}">${cover(b)}</button>`).join('')}</div>`;
        return;
      }
      const ya = e.target.closest('#ya');
      if (ya) {
        const p = $('yap'),
          ab = p.hidden;
        p.hidden = !ab;
        ya.setAttribute('aria-expanded', ab);
        return;
      }
      const y = e.target.closest('[data-an]');
      if (y) {
        anio = y.dataset.an;
        $('nv').innerHTML = numeros();
        pega();
        vivo2();
        $('ya').focus();
        return;
      }
      if ($('yap') && !$('yap').hidden && !e.target.closest('#yap')) {
        $('yap').hidden = true;
        $('ya').setAttribute('aria-expanded', 'false');
      }
      const lb = e.target.closest('.mini,.lk');
      if (lb) go(+lb.dataset.id, lb.querySelector('.cv'));
    };
    $('sv').onclick = (e) => {
      const a = e.target.closest('.ar');
      if (a) {
        const w = a.closest('.sh').querySelector('.rw');
        w.scrollBy({ left: a.dataset.x * w.clientWidth * 0.8, behavior: calm ? 'auto' : 'smooth' });
        return;
      }
      const c = e.target.closest('.cd');
      if (c) go(+c.dataset.id, c.querySelector('.cv'));
    };
    let spin = false;
    $('el').onclick = async () => {
      if (spin) return;
      let a = T.filter(ok);
      if (!a.length) a = T;
      const b = a[(Math.random() * a.length) | 0];
      if (calm) return go(b.id);
      spin = true;
      const bt = $('el');
      bt.classList.add('gira');
      for (let i = 0; i < 11; i++) {
        bt.textContent = a[(Math.random() * a.length) | 0].t;
        await new Promise((r) => setTimeout(r, 60 + i * 16));
      }
      bt.textContent = b.t;
      await new Promise((r) => setTimeout(r, 650));
      bt.classList.remove('gira');
      bt.textContent = 'Que decida el azar';
      spin = false;
      go(b.id);
    };
    /* ficha */
    function like(b) {
      return T.filter((x) => x.id != b.id)
        .map((x) => [x, x.m.filter((k) => b.m.includes(k)).length + (x.a == b.a ? 2 : 0)])
        .filter((x) => x[1])
        .sort((x, z) => z[1] - x[1])
        .slice(0, 8)
        .map((x) => x[0]);
    }
    function sheet(b) {
      const F =
        b.s == 'read'
          ? [
              ['Mi puntaje', st(b.r)],
              ['Páginas', b.p],
              ['Lo leí en', b.d ? mes(b.d) : 'Ni idea'],
            ]
          : [
              ['Páginas', b.p],
              [
                b.s == 'to-read' ? 'Me espera desde' : vivo(b) ? 'Leyendo desde' : 'Olvidado desde',
                mes(b.s == 'to-read' || vivo(b) ? b.e : b.u || b.e),
              ],
            ];
      const k = like(b);
      const est =
          b.s == 'read' ? 'Leído' : b.s == 'to-read' ? 'En la pila' : vivo(b) ? 'Leyendo ahora' : 'Olvidado',
        cu = b.s == 'read' ? (b.d ? mes(b.d) : '') : mes(b.s == 'to-read' || vivo(b) ? b.e : b.u || b.e);
      const SL = [
          'left:-13%;top:9%',
          'right:-10%;top:-4%',
          'left:-8%;top:46%',
          'right:-15%;top:34%',
          'left:4%;bottom:-5%',
          'left:-16%;top:68%',
          'left:30%;top:-6%',
        ],
        sd = (b.id * 9301 + 49297) % 233280,
        MO = [0, 1, 2, 3, 4, 5].map((i) => {
          const s = SL[(sd + i * 3) % SL.length].split(';');
          return `${s.join(';')};--r:${((sd >> (i * 3)) % 29) - 14}deg;--sz:${[1.08, 0.9, 1, 0.94][(sd + i) % 4]}`;
        });
      const MDS = (b.ma || mds(b)).filter((k) => M[k]),
        RO2 = [-1.6, 1.2, -0.8, 1.6, -1.2, 0.8],
        nub = MDS.length
          ? `<div class="mds"><h2 class="ceja">Ideal para</h2><div class="nube nb2">${MDS.map((k, i) => `<span style="--s:${Math.max(0.55, 1 - i * 0.07).toFixed(2)};--r:${RO2[i % RO2.length]}deg;--gb:${M[k][1]};--gc:${M[k][2]};--i:${i}">${M[k][0]}</span>`).join('')}</div></div>`
          : '';
      $('fc').style.cssText = vars(b);
      $('fc').innerHTML =
        `<header class="lbh"><button class="bk"><span aria-hidden="true">←</span>Biblioteca</button><div class="lbg"><div class="lbt"><p class="ceja">${est}${cu ? ' · ' + cu : ''}</p><h1>${esc(b.t)}</h1><p class="lba">de ${esc(b.a)}</p><div class="tg gs">${etq((b.ga || gens(b)).filter((k) => M[k]))}</div>${b.z || b.h ? `<div class="dq"><h2 class="ceja">De qué va</h2>${b.z ? `<p>${esc(b.z)}</p>` : ''}${b.h ? `<a class="hc" target="_blank" rel="noopener" href="https://hardcover.app/books/${encodeURIComponent(b.h)}">Ver en Hardcover ↗</a>` : ''}</div>` : ''}<dl class="fa">${F.map((x) => `<div><dt class="ceja">${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>${b.w ? '' : nub}</div><div class="hero">${cover(b)}${b.v ? `<span class="vrd"><small>Mi veredicto</small>${esc(b.v)}</span>` : ''}</div></div></header>` +
        (b.w
          ? `<section class="cuerpo${nub ? ' dos' : ' uno'}">${nub}${b.w ? `<article class="vdc"><header><h2 class="ceja">Mi veredicto</h2></header>${b.x ? '<button id="ver">Ver igual, aunque hay spoilers</button>' : ''}<div id="rt" class="${b.x ? 'sp' : ''}" ${b.x ? 'aria-hidden="true"' : ''}>${b.w.map((p) => `<p>${esc(p)}</p>`).join('')}</div></article>` : ''}</section>`
          : '') +
        (k.length
          ? `<section class="sh"><header><h2>${b.s == 'read' ? 'Después de este' : 'También podría ser'}</h2><button class="ar" data-x="-1" aria-label="Anteriores">←</button><button class="ar" data-x="1" aria-label="Siguientes">→</button></header><div class="rw">${k.map(card).join('')}</div></section>`
          : '') +
        '<p class="ft"></p>';
    }
    $('fc').addEventListener('pointermove', (e) => {
      if (calm || e.pointerType != 'mouse') return;
      const c = e.target.closest('.hero');
      const hv = $('fc').querySelector('.hero');
      if (!hv) return;
      if (!c) {
        hv.style.removeProperty('--rx');
        hv.style.removeProperty('--ry');
        return;
      }
      const r = c.getBoundingClientRect();
      hv.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 14 + 'deg');
      hv.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 10 + 'deg');
    });
    $('fc').addEventListener('pointerleave', () => {
      const hv = $('fc').querySelector('.hero');
      hv?.style.removeProperty('--rx');
      hv?.style.removeProperty('--ry');
    });
    function render(id) {
      const b = by[id];
      $('nv').hidden = true;
      $('lib').hidden = !!b;
      $('fc').hidden = !b;
      if (b) {
        sheet(b);
        ir(0);
        requestAnimationFrame(flechas);
      } else ir(y0);
      marca();
    }
    let now = 0;
    const idOf = () => +(location.hash.match(/^#libro-(\d+)$/) || [])[1] || 0;
    function go(id, el) {
      if (!now) y0 = scrollY;
      const run = () => {
        if (el) el.style.viewTransitionName = '';
        now = id;
        render(id);
      };
      if (document.startViewTransition && !calm) {
        const old = $('fc').querySelector('.hero .cv');
        if (old && el) old.style.viewTransitionName = 'none';
        if (el) el.style.viewTransitionName = 'tapa';
        document
          .startViewTransition(run)
          .finished.catch(() => {})
          .finally(() => {
            location.hash = 'libro-' + id;
          });
      } else {
        run();
        location.hash = 'libro-' + id;
      }
    }
    $('fc').onclick = (e) => {
      const a = e.target.closest('.ar');
      if (a) {
        const w = a.closest('.sh').querySelector('.rw');
        w.scrollBy({ left: a.dataset.x * w.clientWidth * 0.8, behavior: calm ? 'auto' : 'smooth' });
        return;
      }
      const c = e.target.closest('.cd');
      if (c) return go(+c.dataset.id, c.querySelector('.cv'));
      if (e.target.closest('.bk')) {
        back();
        return;
      }
      if (e.target.id == 'ver') {
        $('rt').className = '';
        $('rt').removeAttribute('aria-hidden');
        e.target.remove();
      }
    };
    function back() {
      const id = now,
        run = () => {
          now = 0;
          render(0);
          const c = document.querySelector(`#sv .cd[data-id="${id}"] .cv`);
          if (c) {
            const r = c.getBoundingClientRect();
            if (r.bottom > 0 && r.top < innerHeight) {
              c.style.viewTransitionName = 'tapa';
              setTimeout(() => (c.style.viewTransitionName = ''), 700);
            }
          }
        };
      if (document.startViewTransition && !calm) document.startViewTransition(run);
      else run();
      location.hash = 'biblioteca';
    }
    const enNum = () => location.hash == '#numeros';
    function nums() {
      $('lib').hidden = $('fc').hidden = true;
      $('nv').hidden = false;
      $('nv').innerHTML = numeros();
      pega();
      vivo2();
      ir(0);
      marca();
      requestAnimationFrame(() => {
        pone();
        dispatchEvent(new Event('scroll'));
      });
    }

    let obs2;
    function vivo2() {
      obs2?.disconnect();
      const caps = $('nv').querySelectorAll('.cap');
      if (!caps.length) return;
      const cuenta = (el) => {
        const n = +el.dataset.cuenta,
          t0 = performance.now(),
          d = 900;
        if (calm) {
          el.textContent = n.toLocaleString('es-AR');
          return;
        }
        const f = (t) => {
          const p = Math.min(1, (t - t0) / d),
            v = Math.round(n * (1 - Math.pow(1 - p, 3)));
          el.textContent = v.toLocaleString('es-AR');
          if (p < 1) requestAnimationFrame(f);
        };
        requestAnimationFrame(f);
      };
      obs2 = new IntersectionObserver(
        (es) =>
          es.forEach((x) => {
            if (x.isIntersecting) {
              x.target.classList.add('vis');
              x.target.querySelectorAll('[data-cuenta]').forEach(cuenta);
              obs2.unobserve(x.target);
            }
          }),
        { threshold: 0.25 },
      );
      caps.forEach((c) => (calm ? c.classList.add('vis') : obs2.observe(c)));
    }
    {
      let pend = false;
      addEventListener(
        'scroll',
        () => {
          if (pend) return;
          pend = true;
          requestAnimationFrame(() => {
            pend = false;
            const v = $('nv').querySelector('.vj');
            if (!v || $('nv').hidden) return;
            const r = v.getBoundingClientRect(),
              p = Math.min(
                1,
                Math.max(0, (innerHeight * 0.5 - r.top) / Math.max(1, r.height - innerHeight * 0.5)),
              );
            v.style.setProperty('--avance', p.toFixed(4));
          });
        },
        { passive: true },
      );
    }
    function pega() {
      const n = $('nv').querySelector('.nu'),
        b = $('nv').querySelector('.nh'),
        z = $('nv').querySelector('.izq');
      if (!n) return;
      const hb = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--barra'));
      n.style.setProperty('--hb', hb + 'px');
      if (z) z.style.setProperty('--t', Math.min(hb + 18, innerHeight - z.offsetHeight - 24) + 'px');
    }
    addEventListener('resize', pega);
    addEventListener('hashchange', () => {
      const hacer = () => {
        if (enNum()) {
          if (!now) y0 = scrollY;
          now = 0;
          return nums();
        }
        const was = !$('nv').hidden,
          id = idOf();
        if (id != now || was) {
          now = id;
          render(id);
        }
      };
      const cambia = enNum() == $('nv').hidden;
      if (cambia && document.startViewTransition && !calm) {
        const R = document.documentElement;
        R.style.setProperty('--vtbg', enNum() ? '#ef9cc3' : '#93bfe6');
        R.classList.add('desliza');
        const t = document.startViewTransition(hacer);
        t.finished.catch(() => {}).finally(() => R.classList.remove('desliza'));
      } else hacer();
    });
    shelves();
    now = by[idOf()] ? idOf() : 0;
    if (now) render(now);
    else if (enNum()) nums();
    function marca() {
      const v = !$('fc').hidden ? '' : $('nv').hidden ? 'lib' : 'nv';
      document
        .querySelectorAll('.lks a,.abajo a')
        .forEach((a) =>
          a.dataset.v == v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'),
        );
      pone();
    }
    function pone() {
      document.querySelectorAll('.lks,.abajo').forEach((c) => {
        const i = c.querySelector('.ind'),
          a = c.querySelector('a[aria-current]');
        if (!a || !a.offsetWidth) {
          i.classList.remove('on');
          return;
        }
        i.style.left = a.offsetLeft + 'px';
        i.style.width = a.offsetWidth + 'px';
        i.style.top = a.offsetTop + 'px';
        i.classList.add('on');
      });
    }
    addEventListener('resize', pone);
    document.fonts?.ready.then(pone);
    document.querySelector('.logo').onclick = () => {
      if (location.hash != '#numeros' && $('fc').hidden) ir(0, true);
    };
    {
      let fr = null,
        ult = -1;
      const bf = $('bf'),
        fx = $('frase');
      const frases = () =>
        fr ||
        (fr = B.filter((b) => b.w && !b.x).flatMap(
          (b) =>
            b.w
              .join(' ')
              .match(/[^.!?]+[.!?]+/g)
              ?.map((s) => s.trim())
              .filter((s) => s.length > 24 && s.length < 175)
              .map((s) => [s, b]) || [],
        ));
      const bu = $('burbuja');
      const cierra = () => {
        fx.hidden = true;
        fx.classList.remove('anclada');
        bf.setAttribute('aria-expanded', 'false');
        bu.setAttribute('aria-expanded', 'false');
      };
      // la burbuja sale de la cabeza de la chica: se ubica sobre el dibujo
      const ubica = () => {
        const s = document.querySelector('.portada .chica'),
          il = bu.parentElement;
        if (!s || !il.offsetWidth) return;
        const a = s.getBoundingClientRect(),
          b = il.getBoundingClientRect();
        bu.style.left = ((a.left - b.left + a.width * K.bx) / b.width) * 100 + '%';
        bu.style.top = ((a.top - b.top + a.height * K.by) / b.height) * 100 + '%';
      };
      new ResizeObserver(ubica).observe(document.querySelector('.portada .ilu'));
      addEventListener('hashchange', () => setTimeout(ubica, 60));
      // el globo con la frase se abre al lado de la burbuja
      // el globo abierto queda centrado en la página, debajo de la cara, con la colita hacia ella
      const ancla = () => {
        const c = document.querySelector('.portada .chica').getBoundingClientRect(),
          w = Math.min(460, innerWidth - (innerWidth <= 560 ? 56 : 24)),
          l = (innerWidth - w) / 2,
          cara = c.left + c.width * K.fx;
        fx.classList.add('anclada');
        fx.style.setProperty('--fl', l + 'px');
        fx.style.setProperty('--ft', c.top + c.height * K.fy + 'px');
        fx.style.setProperty('--fw', w + 'px');
        fx.style.setProperty('--fc', Math.max(36, Math.min(w - 36, cara - l)) + 'px');
      };
      bu.onclick = (e) => {
        e.stopPropagation();
        if (!fx.hidden) return cierra();
        bf.onclick();
        ancla();
        bu.setAttribute('aria-expanded', 'true');
      };
      // toda la chica abre la frase, igual que la burbuja
      document.querySelector('.portada .chica').addEventListener('click', (e) => bu.onclick(e));
      addEventListener('scroll', () => fx.classList.contains('anclada') && !fx.hidden && cierra(), {
        passive: true,
      });
      const tira = () => {
        const F = frases();
        if (!F.length) return;
        let i;
        do i = (Math.random() * F.length) | 0;
        while (F.length > 1 && i == ult);
        ult = i;
        const [s, b] = F[i];
        fx.innerHTML = `<button class="cerrar" type="button" aria-label="Cerrar la frase">×</button><blockquote>“${esc(s)}”</blockquote><p><span>sobre <button class="lk" data-id="${b.id}">${esc(b.t)}</button></span><button class="otra">Otra</button></p>`;
        fx.hidden = false;
        bf.setAttribute('aria-expanded', 'true');
        fx.style.animation = 'none';
        fx.offsetWidth;
        fx.style.animation = '';
      };
      bf.onclick = () => {
        if (fx.hidden) {
          tira();
          bf.classList.remove('habla');
          bf.offsetWidth;
          bf.classList.add('habla');
          const o = document.querySelector('.chica .ojo');
          if (o) {
            o.classList.remove('guino');
            o.getBBox && o.getBBox();
            setTimeout(() => o.classList.add('guino'), 10);
            setTimeout(() => o.classList.remove('guino'), 600);
          }
        } else cierra();
      };
      $('abf').onclick = (e) => {
        e.stopPropagation();
        bf.onclick();
      };
      fx.onclick = (e) => {
        e.stopPropagation();
        if (e.target.closest('.cerrar')) {
          cierra();
          return;
        }
        if (e.target.closest('.otra')) tira();
        const l = e.target.closest('.lk');
        if (l) {
          cierra();
          go(+l.dataset.id);
        }
      };
      addEventListener('click', (e) => {
        if (!fx.hidden && !e.target.closest('.barra,.abajo')) cierra();
      });
      addEventListener('hashchange', cierra);
      addEventListener('keydown', (e) => {
        if (e.key == 'Escape' && !fx.hidden) {
          cierra();
          bf.focus();
        }
      });
    }
    marca();
    {
      const ly = $('lyc'),
        act = B.filter((b) => b.s == 'currently-reading').sort((x, y) =>
          String(y.k || y.u || y.e || '')
            .replaceAll('-', '/')
            .localeCompare(String(x.k || x.u || x.e || '').replaceAll('-', '/')),
        );
      if (act.length) {
        const b = act[0];
        ly.outerHTML = `<button class="lyc" id="lyc" data-id="${b.id}" aria-label="Leyendo: ${esc(b.t)}"><span class="mi">${cover(b)}</span><span><b>${esc(b.t)}</b></span></button>`;
        $('lyc').onclick = () => go(b.id);
      } else
        ((ly.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5.5c3-1.2 6-1 9 1 3-2 6-2.2 9-1v13c-3-1.2-6-1-9 1-3-2-6-2.2-9-1z"/><path d="M12 6.5v13"/></svg><span><b>entre libro y libro</b></span>`),
          ly.classList.add('va'));
    }

    {
      const P = document.querySelector('.portada'),
        E = $('el');
      const aj = () => {
        if ($('lib').hidden) return;
        if (innerWidth <= 560) {
          // en el celu el dibujo es más grande que la pantalla y se corta a los costados
          P.style.setProperty('--ih', Math.round((innerWidth * 1.22) / K.r) + 'px');
          return;
        }
        const top = E.offsetTop + E.offsetHeight + 14,
          H = P.clientHeight,
          h = Math.min(
            H * 0.64,
            640,
            H - top - 44,
            Math.min(innerWidth * (innerWidth <= 560 ? 1 : 0.92), 760) / K.r,
          );
        P.style.setProperty('--ih', Math.max(140, h) + 'px');
      };
      new ResizeObserver(aj).observe(document.querySelector('.portada .fb'));
      addEventListener('resize', aj);
      addEventListener('hashchange', () => setTimeout(aj, 30));
      aj();
    }

    {
      const ba = document.querySelector('.barra'),
        tp = document.querySelector('#lib>.top');
      let pend = false;
      const tono = () => {
        pend = false;
        const sh = !$('lib').hidden ? tp : !$('nv').hidden ? document.querySelector('#nv .nx') : null,
          clara = !!sh && sh.getBoundingClientRect().top > ba.getBoundingClientRect().bottom + 4;
        ba.classList.toggle('clara', clara);
        ba.classList.add('compacta');
      };
      addEventListener(
        'scroll',
        () => {
          if (!pend) {
            pend = true;
            requestAnimationFrame(tono);
          }
        },
        { passive: true },
      );
      addEventListener('resize', tono);
      addEventListener('hashchange', () => setTimeout(tono, 60));
      tono();
    }
  }
}
