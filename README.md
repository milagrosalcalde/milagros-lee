# Yo leo · Milagros lee

**Yo leo** sirve para armar tu propia biblioteca de lectura en un minuto. Elegís tu nombre, un personaje y una paleta, y subís tu exportación de **Goodreads** o **Hardcover**. Tus libros aparecen en estantes, con filtros por género y mood, una página para cada libro y tus números del año.

**[Armá la tuya →](https://milagrosalcalde.github.io/milagros-lee/)** · **[Mirá la de Milagros →](https://milagrosalcalde.github.io/milagros-lee/milagros/)**

![Bienvenida de Yo leo: se elige el nombre, de dónde vienen los libros y un personaje con su tono de piel, pelo y colores](docs/yoleo.webp)

## Tres formas de cargar tus libros

| Opción | Cómo se actualiza | Dónde quedan tus datos |
| --- | --- | --- |
| **Goodreads** | Volvés a subir el CSV cuando quieras | Solo en tu navegador |
| **Hardcover** | Volvés a subir el CSV cuando quieras | Solo en tu navegador |
| **Hardcover + GitHub** | Sola, todos los días | En tu propia copia de este repo |

Con Goodreads o Hardcover no hay servidor ni cuentas. El archivo se lee en tu navegador, y las tapas y los géneros se completan con [Open Library](https://openlibrary.org).

### Hardcover + GitHub: tu propia copia que se actualiza sola

1. Tocá **Use this template** arriba en este repo para crear tu copia.
2. En Hardcover, entrá a [hardcover.app/account/api](https://hardcover.app/account/api) y copiá tu token.
3. En tu copia, andá a **Settings → Secrets and variables → Actions → New repository secret**. Ponele de nombre `HARDCOVER_TOKEN` y pegá tu token como valor.
4. En **Settings → Pages**, elegí **GitHub Actions** como origen.
5. Editá `yoleo/config.json` con tu nombre, personaje y paleta:

   ```json
   { "nombre": "Ana", "personaje": "chica", "paleta": "chicle", "piel": 1, "pelo": 3 }
   ```

   - `personaje`: `chica`, `chico`, `c` o `d` (las opciones A, B, C y D).
   - `paleta`: `chicle`, `lavanda`, `durazno` o `azul`.
   - `piel`: de `0` (muy clara) a `3` (oscura).
   - `pelo`: `0` rubio, `1` colorado, `2` castaño claro, `3` oscuro.

La primera vez que corre, el workflow borra de tu copia los libros y ajustes de Milagros. Después trae tus libros de Hardcover todos los días y publica tu biblioteca en `https://<tu-usuario>.github.io/<tu-repo>/`.

> **Tu token es privado.** Queda guardado solo como secreto en tu GitHub y nadie más lo ve: el workflow lo usa para leer tu biblioteca. No lo pegues en ningún otro lado: ni en el código, ni en un issue, ni en un chat.

## Milagros lee

[Mi biblioteca personal de lectura](https://milagrosalcalde.github.io/milagros-lee/milagros/): lo que estoy leyendo, lo que leí y lo que me espera en la pila. Todos los días se actualiza sola con los datos de mi cuenta de [Hardcover](https://hardcover.app). Quien la visita puede cambiar el personaje y la paleta con el botón de abajo a la derecha.

![Portada de Milagros lee: una chica ilustrada leyendo sentada sobre una pila de libros, con el filtro «Quiero leer de todo para lo que pinte»](docs/portada.webp)

### Qué tiene

- **Biblioteca en estantes.** Libros agrupados en Leyendo ahora, Pendientes, Leídos por año y Olvidados, con un buscador por título o autor.
- **Filtro con voz propia.** «Quiero leer *de todo* para *lo que pinte*»: se elige un género y un mood, o se deja que decida el azar.
- **Página de cada libro.** Toma el color de su tapa y muestra géneros, sinopsis, puntaje, mi veredicto y los moods con los que lo votaron los lectores.
- **Mis números.** Un recorrido por capítulos con lo que leí cada año: páginas, meses, autores, estrellas y géneros. También se puede ver todo junto en una sola pantalla.
- **Moods traducidos.** Los moods de Hardcover pasan a frases propias: *tense* es «Comerme las uñas», *dark* es «Ver todo negro» y *sad* es «Llorar en el bondi».

| Biblioteca | Página de un libro | Mis números |
| --- | --- | --- |
| ![Estantes de la biblioteca](docs/biblioteca.webp) | ![Página de un libro](docs/libro.webp) | ![Capítulos de Mis números](docs/numeros.webp) |

### Cómo funciona

```mermaid
flowchart LR
  H[Hardcover<br>API GraphQL] -->|todos los días y en cada push| A[GitHub Actions<br>scripts/traer.mjs]
  D[datos/*.json<br>ajustes a mano] --> A
  A -->|libros.json + tapas en WebP| S[milagros/]
  S --> B[scripts/armar.sh]
  Y[yoleo/] --> B
  C[comun/] --> B
  B -->|_site/| P[GitHub Pages]
```

1. Un workflow de GitHub Actions corre todos los días y cada vez que subo un cambio.
2. `scripts/traer.mjs` consulta mi cuenta de Hardcover, cruza los datos con los ajustes de `datos/` y guarda todo en `milagros/libros.json`. Las tapas nuevas las baja y las convierte a WebP con [sharp](https://sharp.pixelplumbing.com).
3. `scripts/moods.mjs` traduce los géneros y moods que votan los lectores a mis categorías. Solo se queda con los que tienen votos de verdad.
4. Si un libro no tiene veredicto escrito a mano, `scripts/pastilla.mjs` saca una frase corta de mi reseña.
5. `scripts/armar.sh` junta las carpetas en `_site/` y se publica en GitHub Pages: Yo leo en la principal y Milagros lee en `/milagros/`. Si Hardcover falla, se publica lo último guardado y el workflow avisa.

Todo es HTML, CSS y JavaScript sin frameworks: el único paso antes de publicar es copiar archivos. El scroll suave usa [Lenis](https://github.com/darkroomengineering/lenis), las transiciones entre secciones usan la View Transitions API y las animaciones de scroll son CSS. Todo respeta la preferencia de movimiento reducido.

## Estructura

```
comun/                 lo que usan las dos páginas
  css/estilos.css
  js/app.js            estantes, filtros, página de libro y Mis números
  js/lenis.min.js      scroll suave (MIT)
  fuentes/             Funnel Display e Instrument Sans
  favicon.svg
yoleo/                 Yo leo (la principal)
  index.html           bienvenida y biblioteca de quien la arma
  css/bienvenida.css
  js/importar.js       lee los CSV de Goodreads y Hardcover
  config.json          nombre, personaje y paleta de una copia propia
milagros/              Milagros lee (se publica en /milagros/)
  index.html
  css/personaje.css
  js/personaje.js      panel para cambiar personaje y paleta
  libros.json          generado por el script
  tapas/               generadas por el script
scripts/
  traer.mjs            trae la biblioteca de Hardcover
  moods.mjs            traduce géneros y moods
  pastilla.mjs         saca el veredicto corto de una reseña
  armar.sh             junta todo en _site/ para publicar
datos/
  moods.json           géneros y moods a mano, para libros sin clasificar
  sinopsis.json        sinopsis cortas escritas por mí
  stickers.json        veredictos sobre la tapa, escritos a mano
  alias.json           correcciones cuando Hardcover confunde un libro
  goodreads.json       la base que importé de Goodreads
docs/                  capturas para este README
```

## Correrlo localmente

Hace falta Node 22. Para traer libros, además, un token de la API de Hardcover.

```bash
npm ci
npm run ver                              # arma _site/ y lo sirve en http://localhost:3000
HARDCOVER_TOKEN=tu_token npm run traer   # actualiza milagros/libros.json y milagros/tapas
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
