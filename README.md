# Milagros lee

Mi biblioteca personal de lectura: lo que estoy leyendo, lo que leí y lo que me espera en la pila. Todos los días se actualiza sola con los datos de mi cuenta de [Hardcover](https://hardcover.app).

**[Ver el sitio →](https://milagrosalcalde.github.io/milagros-lee/)**

![Portada de Milagros lee: una chica ilustrada leyendo sentada sobre una pila de libros, con el filtro «Quiero leer de todo para lo que pinte»](docs/portada.webp)

## Qué tiene

- **Biblioteca en estantes.** Libros agrupados en Leyendo ahora, Pendientes, Leídos por año y Olvidados, con un buscador por título o autor.
- **Filtro con voz propia.** «Quiero leer *de todo* para *lo que pinte*»: se elige un género y un mood, o se deja que decida el azar.
- **Página de cada libro.** Toma el color de su tapa y muestra géneros, sinopsis, puntaje, mi veredicto y los moods con los que lo votaron los lectores.
- **Mis números.** Un recorrido por capítulos con lo que leí cada año: páginas, meses, autores, estrellas y géneros. También se puede ver todo junto en una sola pantalla.
- **Moods traducidos.** Los moods de Hardcover pasan a frases propias: *tense* es «Comerme las uñas», *dark* es «Ver todo negro» y *sad* es «Llorar en el bondi».

| Biblioteca | Página de un libro | Mis números |
| --- | --- | --- |
| ![Estantes de la biblioteca](docs/biblioteca.webp) | ![Página de un libro](docs/libro.webp) | ![Capítulos de Mis números](docs/numeros.webp) |

## Cómo funciona

```mermaid
flowchart LR
  H[Hardcover<br>API GraphQL] -->|todos los días y en cada push| A[GitHub Actions<br>scripts/traer.mjs]
  D[datos/*.json<br>ajustes a mano] --> A
  A -->|libros.json + tapas en WebP| S[sitio/]
  S --> P[GitHub Pages]
```

1. Un workflow de GitHub Actions corre todos los días y cada vez que subo un cambio.
2. `scripts/traer.mjs` consulta mi cuenta de Hardcover, cruza los datos con los ajustes de `datos/` y guarda todo en `sitio/libros.json`. Las tapas nuevas las baja y las convierte a WebP con [sharp](https://sharp.pixelplumbing.com).
3. `scripts/moods.mjs` traduce los géneros y moods que votan los lectores a mis categorías. Solo se queda con los que tienen votos de verdad.
4. El sitio se publica en GitHub Pages. Si Hardcover falla, se publica lo último guardado y el workflow avisa.

El sitio es HTML, CSS y JavaScript sin frameworks ni paso de compilación. El scroll suave usa [Lenis](https://github.com/darkroomengineering/lenis), las transiciones entre secciones usan la View Transitions API y las animaciones de scroll son CSS. Todo respeta la preferencia de movimiento reducido.

## Estructura

```
sitio/                 lo que se publica
  index.html
  css/estilos.css
  js/app.js            estantes, filtros, página de libro y Mis números
  js/lenis.min.js      scroll suave (MIT)
  fuentes/             Funnel Display e Instrument Sans
  libros.json          generado por el script
  tapas/               generadas por el script
scripts/
  traer.mjs            trae la biblioteca de Hardcover
  moods.mjs            traduce géneros y moods
datos/
  moods.json           géneros y moods a mano, para libros sin clasificar
  sinopsis.json        sinopsis cortas escritas por mí
  stickers.json        veredictos sobre la tapa
  alias.json           correcciones cuando Hardcover confunde un libro
  goodreads.json       la base que importé de Goodreads
docs/                  capturas para este README
```

## Correrlo localmente

Hace falta Node 22 y un token de la API de Hardcover.

```bash
npm ci
HARDCOVER_TOKEN=tu_token npm run traer   # actualiza sitio/libros.json y sitio/tapas
npm run ver                              # sirve sitio/ en http://localhost:3000
```

En GitHub, el token se guarda como el secreto `HARDCOVER_TOKEN` del repositorio. Nunca va en el código.

## Créditos

- Diseño y contenido: Milagros Alcalde.
- Ilustraciones: [Magnific](https://www.magnific.com) (antes Freepik), con licencia gratuita.
- Datos de lectura, puntajes y moods: [Hardcover](https://hardcover.app).
- Las tapas pertenecen a sus editoriales.
- Tipografías: [Funnel Display](https://fonts.google.com/specimen/Funnel+Display) e [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans), con licencia SIL Open Font License.

## Licencia

El código está bajo licencia [MIT](LICENSE). Las ilustraciones, las tapas y las reseñas no están incluidas en esa licencia.
