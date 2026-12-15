// Los tags de cada libro salen sólo de lo que los lectores votaron en Hardcover.
const MOODS = 'nwtlxqzyebsu';
const GENEROS = {
  d: /thriller|suspense|psychological/i, // Thriller
  m: /horror|ghost|haunt/i, // Terror
  p: /myster|detective|crime|murder|sherlock|poirot/i, // Policial
  f: /fantas|romantasy|magic/i, // Fantasía
  a: /romance/i, // Romance
  r: /science fiction(?! & fantasy)|dystop|sci-fi/i, // Ciencia ficción
};
const SUELTOS = {
  o: /^(?!juvenile).*non-?fiction|business|technology|self-help/i,
  j: /gothic/i,
  k: /paranormal|supernatural/i,
  i: /historical/i,
  c: /contemporary|realistic/i,
  v: /classic/i,
  g: /young adult|\bya\b/i,
  h: /lgbt|queer|gay|lesbian|m\/m|danmei/i,
};

// respaldo: tags puestos a mano, que se usan sólo mientras Hardcover no tenga moods (o género) de ese libro.
export function etiquetar(libro, respaldo = '') {
  if (respaldo && !libro?.cached_tags?.Mood?.length) return [...respaldo];
  const t = libro?.cached_tags || {},
    out = [];
  const suma = (lista, r) => (lista || []).filter((x) => r.test(x.tag)).reduce((n, x) => n + x.count, 0);
  // géneros: los que tienen al menos un tercio de los votos del género principal
  const g = Object.entries(GENEROS)
    .map(([k, r]) => [k, suma(t.Genre, r) + suma(t.Tag, r)])
    .sort((x, y) => y[1] - x[1]);
  for (const [k, n] of g) if (n && n >= g[0][1] * 0.34) out.push(k);
  for (const [k, r] of Object.entries(SUELTOS))
    if (suma(t.Genre, r) >= Math.max(1, (g[0]?.[1] || 0) * 0.1) && !(k === 'o' && g[0][1])) out.push(k);
  if (!out.length) out.push(...[...respaldo].filter((k) => !MOODS.includes(k)));
  // moods: se comparan con el más votado del libro y piden dos votos o más
  const M = (k) => (t.Mood || []).find((x) => x.tag.toLowerCase() === k)?.count || 0;
  const tope = Math.max(0, ...(t.Mood || []).map((x) => x.count)),
    de = (k, parte) => M(k) >= 2 && M(k) >= tope * parte;
  if (de('funny', 0.55)) out.push('x');
  if (de('sad', 0.4)) out.push('t');
  if (de('emotional', 0.5)) out.push('l');
  if (de('hopeful', 0.4) || de('lighthearted', 0.5) || de('relaxing', 0.4)) out.push('q');
  if (de('reflective', 0.4) || de('challenging', 0.4)) out.push('y');
  if (de('tense', 0.75)) out.push('n');
  if (de('dark', 0.9)) out.push('w');
  if (de('adventurous', 0.6)) out.push('z');
  if (de('mysterious', 0.9)) out.push('s');
  if (de('informative', 0.5)) out.push('u');
  const c = (k) => (t.Tag || []).find((x) => x.tag === k)?.count || 0,
    quer = c('Loveable Characters'),
    odi = c('Unloveable Characters');
  if (quer >= 3 && quer >= odi * 2) out.push('e');
  if (odi >= 4 && odi >= quer * 6) out.push('b');
  if (!out.some((k) => MOODS.includes(k))) {
    // pocos votos: vale el mood más votado; sin ninguno, el que sugiere el género
    const uno = {
      mysterious: 's',
      tense: 'n',
      dark: 'w',
      sad: 't',
      emotional: 'l',
      funny: 'x',
      lighthearted: 'q',
      hopeful: 'q',
      relaxing: 'q',
      reflective: 'y',
      challenging: 'y',
      adventurous: 'z',
      informative: 'u',
    };
    const v = [...(t.Mood || [])]
      .sort((x, y) => y.count - x.count)
      .map((x) => uno[x.tag.toLowerCase()])
      .find(Boolean);
    const gen = { d: 'n', m: 'w', j: 'w', k: 'w', p: 's', f: 'z', a: 'q', r: 'y', o: 'u' },
      w = out.find((k) => gen[k]);
    if (v) out.push(v);
    else if (w) out.push(gen[w]);
  }
  return out;
}

// Todo lo que votaron los lectores, ordenado por votos: para la página de cada libro.
// g: todos los géneros asociados (aunque tengan pocos votos). m: todos los moods equivalentes.
export function todos(libro) {
  const t = libro?.cached_tags || {};
  const suma = (lista, r) => (lista || []).filter((x) => r.test(x.tag)).reduce((n, x) => n + x.count, 0);
  const g = [...Object.entries(GENEROS), ...Object.entries(SUELTOS)]
    .map(([k, r]) => [k, suma(t.Genre, r) + (GENEROS[k] ? suma(t.Tag, r) : 0)])
    .filter((x) => x[1] > 0)
    .sort((x, y) => y[1] - x[1])
    .map((x) => x[0]);
  const EQ = {
    funny: 'x',
    sad: 't',
    emotional: 'l',
    hopeful: 'q',
    lighthearted: 'q',
    relaxing: 'q',
    inspiring: 'q',
    reflective: 'y',
    challenging: 'y',
    tense: 'n',
    dark: 'w',
    adventurous: 'z',
    mysterious: 's',
    informative: 'u',
  };
  const vm = {};
  for (const x of t.Mood || []) {
    const k = EQ[x.tag.toLowerCase()];
    if (k) vm[k] = (vm[k] || 0) + x.count;
  }
  const c = (k) => (t.Tag || []).find((x) => x.tag === k)?.count || 0;
  if (c('Loveable Characters')) vm.e = (vm.e || 0) + c('Loveable Characters');
  if (c('Unloveable Characters')) vm.b = (vm.b || 0) + c('Unloveable Characters');
  // solo los moods con peso real: dos votos o más y al menos un cuarto del más votado
  const tope = Math.max(0, ...Object.values(vm));
  const m = Object.entries(vm)
    .filter(([k, n]) => n >= Math.max(2, tope * 0.25) && (!'eb'.includes(k) || n >= 3))
    .sort((x, y) => y[1] - x[1])
    .map((x) => x[0]);
  return { g, m };
}
