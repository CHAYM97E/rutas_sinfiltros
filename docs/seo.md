# SEO y búsqueda con IA

Resumen de cómo está preparado el sitio para Google, Bing y los buscadores con
IA (ChatGPT, Perplexity, Claude, Gemini, Copilot), y qué queda por hacer a mano.

## Dónde está cada cosa

| Qué | Archivo |
| --- | --- |
| Dominio, nombre y datos de contacto públicos | `lib/seo/site.ts` |
| Título, descripción e imagen de cada página (es / en) | `lib/seo/pages.ts` |
| Metadatos: canonical, hreflang, Open Graph, Twitter, robots | `lib/seo/metadata.ts` |
| Datos estructurados JSON-LD | `lib/seo/schema.ts`, `lib/seo/tour-schema.ts` |
| Sitemap XML | `app/sitemap.ts` → `/sitemap.xml` |
| robots.txt | `app/robots.ts` → `/robots.txt` |
| Página 404 (bilingüe, sin indexar) | `app/global-not-found.tsx` |
| Direcciones por idioma | `lib/i18n/routes.ts`, `docs/idiomas.md` |
| Tests | `tests/seo.test.ts` |

## Cada página

- **Título y descripción únicos** en cada idioma, escritos a partir del
  contenido visible de la página (`lib/seo/pages.ts`). Los tests comprueban que
  no se repiten y que tienen una longitud razonable.
- **Canonical** a sí misma (la versión española a la española, la inglesa a la
  inglesa).
- **hreflang** `es`, `en` y `x-default` (que apunta al español, el idioma
  original del sitio).
- **Open Graph y Twitter** con título, descripción, imagen y `og:locale`.
- **`<html lang>`** correcto en cada versión.

Para añadir una página nueva: crea la entrada en `lib/seo/pages.ts`, la página
española en `app/(es)/…` y la inglesa en `app/(en)/en/…` (copiando el patrón de
una existente), y ejecuta `npm test`.

## Datos estructurados (Schema.org)

Solo describen lo que la página muestra:

- **Todo el sitio:** `TravelAgency` (nombre, logo, correo, teléfono, Merzouga,
  Instagram) y `WebSite`.
- **Cada página:** `WebPage` / `CollectionPage` / `AboutPage` / `ContactPage`
  y `BreadcrumbList`.
- **Tours:** `TouristTrip` con el itinerario día a día, las paradas del mapa
  (con coordenadas), lo incluido y lo no incluido, y `FAQPage` con las
  preguntas frecuentes de la página.
- **Excursiones:** `TouristTrip` con `Offer` en euros, solo con los precios
  que aparecen en la página.

Se quitaron las valoraciones (`aggregateRating` 4,9 / 47 opiniones, etc.) que
estaban escritas a mano en las páginas de tours: no hay forma de comprobarlas y
Google puede penalizar datos de opiniones que no son verificables. Las opiniones
que se ven en las páginas siguen ahí, pero no se marcan como `Review`.

Validar: [Prueba de resultados enriquecidos](https://search.google.com/test/rich-results)
y [Schema Markup Validator](https://validator.schema.org/).

## Rastreo e IA

- `robots.txt` permite todo menos `/api/` y nombra expresamente a los robots de
  búsqueda con IA (OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot,
  Claude-SearchBot…) para que quede claro que no están bloqueados.
- También permite los robots que recogen datos para entrenar modelos (GPTBot,
  Google-Extended, Applebot-Extended). Es una decisión de la agencia: si no se
  quiere, se pueden pasar a `disallow` en `app/robots.ts` sin afectar a la
  aparición en Google ni en la búsqueda de ChatGPT.
- Todo el contenido está en el HTML generado (no depende de JavaScript para
  leerse): itinerarios, incluido / no incluido, preguntas frecuentes y precios.
- Los robots no se redirigen por idioma (ver `docs/idiomas.md`).

## Páginas sin indexar

- `/tours/errachidia/` (y `/en/tours/errachidia/`): no tiene ningún tour, así que
  lleva `noindex` y no está en el sitemap. Se indexa sola en cuanto haya un tour
  que salga de Errachidia.
- `/marrakech/` (y `/en/marrakech/`): es una versión corta de «Sobre nosotros»
  con el mismo titular y ningún enlace interno lleva a ella. Lleva `noindex` para
  no competir con `/sobre/`. Si se quiere usar, quitar `noindex` en
  `lib/seo/pages.ts`, darle contenido propio y enlazarla.

## Pasos manuales (fuera del código)

1. **Dominio.** Confirmar el dominio definitivo. Por defecto se usa
   `https://rutasinfiltros.com`; si es otro, definir `NEXT_PUBLIC_SITE_URL` en
   el hosting (sin barra final) y volver a generar el sitio.
2. **Google Search Console.** Añadir la propiedad (mejor de tipo *Dominio*, por
   DNS). Si se usa la etiqueta HTML, copiar solo el valor de `content` en
   `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` y volver a generar el sitio.
   Después: *Sitemaps* → enviar `sitemap.xml`; *Inspección de URL* → pedir la
   indexación de `/` y `/en/`.
3. **Bing Webmaster Tools.** Importar la propiedad desde Search Console o
   verificar con `NEXT_PUBLIC_BING_SITE_VERIFICATION`, y enviar el sitemap.
   Bing alimenta también la búsqueda de ChatGPT y Copilot.
4. **Redirecciones 301.** Si el sitio anterior tenía otras direcciones, se
   configuran en el hosting (un sitio estático no puede hacer 301 desde el
   código). Que la 404 del hosting sirva `404.html`.
5. **Analítica.** `@vercel/analytics` solo mide si el sitio está en Vercel. En
   otro hosting hay que añadir otra herramienta (por ejemplo Google Analytics 4,
   que necesita aviso de cookies).
6. **Perfil de Google Business** de la agencia en Merzouga, con el mismo nombre,
   teléfono y dirección que el sitio.
7. **Revisar contenidos** (ver la lista de abajo) antes de dar de alta el sitio.

## Contenido que conviene revisar

No se ha cambiado nada de esto porque son datos de la agencia:

- Las páginas de tour muestran el correo `hola@atlasysahara.com`, que no es de
  Ruta Sin Filtros (el resto del sitio usa `rutasinfiltros@gmail.com`).
- El botón de WhatsApp dice «Mama Travel Tours».
- El listado `/tours/` muestra «Desde 45 €», «Desde 40 €»… que no coinciden con
  los precios de las páginas de excursión (por ejemplo Agafay desde 65 €).
- El tour de 15 días dice salir de Casablanca, pero su itinerario empieza en
  Agadir.
- Los enlaces de Facebook y TripAdvisor del pie de página son genéricos.
- Las opiniones de las páginas de tour no tienen fuente.
