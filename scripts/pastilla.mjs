// Saca de la reseña una frase corta para la pastilla: "muy fácil y rápido", "totalmente sofocante"...
export function pastilla(w) {
  const texto = (Array.isArray(w) ? w.join(' ') : w || '').toLowerCase();
  const P = '\\p{L}+';
  const pruebas = [
    new RegExp(
      `\\b(?:muy|re|súper|super|totalmente|bastante|demasiado|tan|híper)\\s+(${P}(?:\\s+(?:y|e)\\s+${P})?)`,
      'gu',
    ),
    new RegExp(
      `\\bme (?:pareció|resultó|parecio|resulto)\\s+(?:un libro\\s+|una historia\\s+)?(${P}(?:\\s+(?:y|e)\\s+${P})?)`,
      'gu',
    ),
  ];
  const nada = /^(bien|mal|poco|mucho|bueno|buena|lento|que|de|la|el|lo|un|una|en)$/;
  for (const re of pruebas)
    for (const m of texto.matchAll(re)) {
      let f = m[0].replace(/\s+(de|para|en|que|con)$/, '').trim();
      const ult = m[1].split(/\s+/)[0];
      if (nada.test(ult) || f.length > 24) continue;
      return f[0].toUpperCase() + f.slice(1);
    }
  return '';
}
