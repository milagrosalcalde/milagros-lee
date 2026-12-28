#!/usr/bin/env bash
# Arma en _site/ lo que se publica en GitHub Pages.
#   En este repo: Yo leo en la principal y Milagros lee en /milagros/.
#   En una copia de la plantilla: la biblioteca de quien la copió en la principal
#   (o la bienvenida de Yo leo, si todavía no tiene libros).
set -euo pipefail
cd "$(dirname "$0")/.."

rm -rf _site
mkdir -p _site
cp -r yoleo/. comun/. _site/

if [ "${GITHUB_REPOSITORY:-milagrosalcalde/milagros-lee}" = milagrosalcalde/milagros-lee ]; then
  mkdir -p _site/milagros
  cp -r milagros/. comun/. _site/milagros/
elif [ -s milagros/libros.json ]; then
  cp milagros/libros.json _site/
  [ -d milagros/tapas ] && cp -r milagros/tapas _site/
fi

# Cada publicación lleva su número de versión, para que el navegador no use estilos ni código viejos.
v=$(git rev-parse --short HEAD 2>/dev/null || date +%s)
find _site -name index.html -exec sed -i.bak -E "s#((href|src)=\"(css|js)/[^\"?]+)\"#\1?v=$v\"#g" {} +
find _site -name '*.bak' -delete
echo "Listo: _site/ (versión $v)"
