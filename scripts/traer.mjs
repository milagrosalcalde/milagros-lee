// Trae la biblioteca de Hardcover y guarda libros y tapas en milagros/.
import { readFile, writeFile, access } from 'node:fs/promises';
import sharp from 'sharp';
import { etiquetar, todos } from './moods.mjs';
import { pastilla } from './pastilla.mjs';

const URL_API = process.env.HARDCOVER_URL || 'https://api.hardcover.app/v1/graphql';
const token = (process.env.HARDCOVER_TOKEN || '').trim().replace(/^Bearer\s+/i, '');
if (!token) {
  console.error('Falta el secreto HARDCOVER_TOKEN.');
  process.exit(1);
}

const leer = async (f) => JSON.parse(await readFile(f, 'utf8'));
const norm = (s) =>
  String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\(.*?\)/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

async function pedir(query, variables = {}) {
  const r = await fetch(URL_API, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
    body: JSON.stringify({ query, variables }),
    signal: AbortSignal.timeout(60000),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.errors)
    throw new Error(`Hardcover respondió ${r.status}: ${JSON.stringify(j.errors || j).slice(0, 400)}`);
  return j.data;
}

const { me } = await pedir('{ me { id } }');
const yo = Array.isArray(me) ? me[0]?.id : me?.id;
// updated_at dice cuándo tocaste el libro por última vez (por ejemplo, al marcarlo como leyendo); si Hardcover no lo ofrece, se sigue sin él.
const consulta = (extra) => `query ($u: Int!) {
  user_books(where: {user_id: {_eq: $u}, status_id: {_in: [1, 2, 3]}, privacy_setting_id: {_neq: 3}}, order_by: {date_added: desc}) {
    status_id rating review_raw review_has_spoilers date_added last_read_date ${extra}
    book { id slug title pages cached_tags image { url } contributions { author { name } } }
    edition { title pages isbn_13 image { url } }
    user_book_reads(order_by: {id: desc}, limit: 1) { progress progress_pages started_at }
  }
}`;
let user_books;
try {
  ({ user_books } = await pedir(consulta('updated_at'), { u: yo }));
} catch (e) {
  console.warn('Sin updated_at:', e.message.slice(0, 160));
  ({ user_books } = await pedir(consulta(''), { u: yo }));
}
if (!user_books?.length) {
  console.error('Hardcover no devolvió libros: no toco nada.');
  process.exit(1);
}

const base = await leer('datos/goodreads.json'),
  stickers = await leer('datos/stickers.json'),
  sinopsis = await leer('datos/sinopsis.json'),
  moods = await leer('datos/moods.json'),
  alias = await leer('datos/alias.json');
const buscar = (o, t) => Object.entries(o).find(([k]) => !k.startsWith('_') && norm(k) === norm(t))?.[1];
const libres = new Set(base),
  antes = new Map((await leer('milagros/libros.json').catch(() => [])).map((l) => [l.id, l]));
const hoy = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Buenos_Aires' })
    .format(new Date())
    .replaceAll('-', '/'),
  IMPORTADO = '2026/12/10';
const fecha = (d) => (d ? String(d).slice(0, 10).replaceAll('-', '/') : '');
const limpiar = (s) =>
  String(s || '')
    .replace(/<\s*(br|\/p)[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .split(/\n+/)
    .map((x) => x.trim())
    .filter(Boolean);

const salida = [],
  tapas = [];
for (const u of user_books) {
  const ali = alias[u.edition?.title] || alias[u.book.title];
  const isbn = ali ? '' : u.edition?.isbn_13 || '',
    titulos = ali ? [ali.t] : [u.edition?.title, u.book.title].filter(Boolean);
  const b =
    [...libres].find((x) => isbn && x.n === isbn) ||
    [...libres].find((x) => titulos.some((t) => norm(t) === norm(x.t)));
  if (b) libres.delete(b);
  const t = b?.t || titulos[0],
    p = b?.p || u.edition?.pages || u.book.pages || 0;
  const m = etiquetar(ali && !ali.tags ? null : u.book, buscar(moods, t));
  const l = {
    id: b?.id || 9e9 + u.book.id,
    t,
    a: u.book.contributions?.[0]?.author?.name || b?.a || '',
    p,
    r: +(u.rating || 0),
    d: u.status_id === 3 ? fecha(u.last_read_date) || b?.d || '' : '',
    e: b?.e || fecha(u.date_added),
    s: { 1: 'to-read', 2: 'currently-reading', 3: 'read' }[u.status_id],
    m,
  };
  if (!(ali && !ali.tags)) {
    const x = todos(u.book);
    if (x.g.length) l.ga = x.g;
    if (x.m.length) l.ma = x.m;
  }
  // u: último movimiento de un libro empezado. Los importados usan la fecha de Goodreads, porque Hardcover pone la del día de la importación.
  if (u.status_id === 2) {
    const x = u.user_book_reads?.[0],
      ini = fecha(x?.started_at),
      a = antes.get(l.id);
    l.g = +(x?.progress_pages || x?.progress || 0);
    if (ini) l.q = ini; // fecha en que lo empecé a leer
    const avanzo = a && (a.s !== l.s || (a.g != null && a.g !== l.g));
    l.u = avanzo ? hoy : [b && ini <= IMPORTADO ? b.e : ini || fecha(u.date_added), a?.u || ''].sort().at(-1);
    l.k = [fecha(u.updated_at), ini, fecha(u.date_added)].filter(Boolean).sort().at(-1) || '';
  }
  if (sinopsis[l.id] || buscar(sinopsis, t)) l.z = sinopsis[l.id] || buscar(sinopsis, t);
  if (u.book.slug && !ali) l.h = u.book.slug;
  const w = limpiar(u.review_raw);
  if (w.length || b?.w) l.w = w.length ? w : b.w;
  if (u.review_has_spoilers || b?.x) l.x = 1;
  // la pastilla: la escrita a mano en datos/stickers.json, la de Goodreads, o una frase corta de la reseña
  const v = buscar(stickers, t) || b?.v || pastilla(l.w);
  if (v) l.v = v;
  salida.push(l);
  if (!b) console.log('Libro nuevo:', t);
  tapas.push([l, ali?.tapa === false ? null : u.edition?.image?.url || u.book.image?.url]);
}
for (const b of libres) {
  console.log('No está en Hardcover, queda el dato de Goodreads:', b.t);
  salida.push(sinopsis[b.id] ? { ...b, z: sinopsis[b.id] } : b);
}

// El color más vivo de la tapa, para teñir la tarjeta y la ficha.
async function color(f) {
  const d = await sharp(f)
      .resize(48, 72, { fit: 'fill' })
      .removeAlpha()
      .toColourspace('srgb')
      .raw()
      .toBuffer(),
    h = Array.from({ length: 24 }, () => [0, 0, 0, 0]);
  for (let i = 0; i < d.length; i += 3) {
    const [r, g, b] = [d[i] / 255, d[i + 1] / 255, d[i + 2] / 255],
      M = Math.max(r, g, b),
      c = M - Math.min(r, g, b);
    if (c < 0.18) continue;
    const t = M === r ? ((g - b) / c + 6) % 6 : M === g ? (b - r) / c + 2 : (r - g) / c + 4,
      k = h[Math.floor(t * 4) % 24];
    k[0] += r * c;
    k[1] += g * c;
    k[2] += b * c;
    k[3] += c;
  }
  const k = h.sort((x, y) => y[3] - x[3])[0];
  if (k[3] < 45) return '';
  const v = [k[0] / k[3], k[1] / k[3], k[2] / k[3]],
    q = 0.92 / Math.max(...v);
  return (
    '#' +
    v
      .map((x) =>
        Math.round(Math.min(1, x * Math.max(1, q)) * 255)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
}

let nuevas = 0,
  sin = 0;
for (const [l, url] of tapas) {
  const f = `tapas/${l.id}.webp`;
  try {
    if (
      !(await access('milagros/' + f).then(
        () => 1,
        () => 0,
      ))
    ) {
      if (!url || !url.startsWith(process.env.HARDCOVER_URL ? 'http' : 'https://')) {
        sin++;
        continue;
      }
      const r = await fetch(url, { signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw new Error(r.status);
      await sharp(Buffer.from(await r.arrayBuffer()))
        .resize({ width: 480, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile('milagros/' + f);
      nuevas++;
    }
    l.img = f;
    const c = await color('milagros/' + f);
    if (c) l.o = c;
  } catch (e) {
    sin++;
    console.log('Sin tapa:', l.t, e.message);
  }
}
await writeFile('milagros/libros.json', JSON.stringify(salida, null, 0).replaceAll('},{', '},\n{') + '\n');
console.log(`${salida.length} libros, ${nuevas} tapas nuevas, ${sin} sin tapa.`);
