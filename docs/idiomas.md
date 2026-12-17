# Idiomas del sitio (español / inglés)

El sitio se muestra en **español** o en **inglés**.

## Direcciones por idioma

Cada página existe dos veces, con su propia dirección indexable:

| Español (original) | Inglés |
| --- | --- |
| `/` | `/en/` |
| `/tours/…` | `/en/tours/…` |
| `/excursions/…` | `/en/excursions/…` |
| `/destinos/` | `/en/destinations/` |
| `/actividades/` | `/en/activities/` |
| `/sobre/` | `/en/about/` |
| `/contacto/` | `/en/contact/` |

Las direcciones en español no cambian. Los nombres de tours y excursiones
(`/tours/<slug>/`) se mantienen en los dos idiomas para no romper enlaces.
La tabla de equivalencias está en `lib/i18n/routes.ts` (`localizePath`).

- `app/(es)/layout.tsx` y `app/(en)/layout.tsx` son los dos layouts raíz: cada
  uno genera `<html lang="es">` o `<html lang="en">`.
- Las páginas en inglés (`app/(en)/en/…/page.tsx`) reutilizan el mismo
  componente que la española (`app/(es)/…/content.tsx`): el diseño es idéntico.
- Todos los enlaces internos usan `@/components/localized-link`, que añade
  `/en/` cuando la página está en inglés.

## Cómo se elige el idioma

1. Si el visitante eligió un idioma con el selector **ES / EN** del menú, se usa
   ese idioma. La elección se guarda en `localStorage` (clave `rsf-locale`) y
   manda en las visitas siguientes.
2. Si no eligió nada, se mira el idioma preferido del navegador
   (`navigator.languages[0]`): español (`es`, `es-ES`, `es-MX`…) → español;
   **cualquier otro idioma** (inglés, francés, árabe…) → inglés.

Si la página abierta no está en ese idioma, un script que se ejecuta antes de
pintar (`lib/i18n/boot-script.ts`) lleva al visitante a la misma página en su
idioma. **Los robots no se redirigen nunca** (Googlebot, Bingbot,
OAI-SearchBot, PerplexityBot, ClaudeBot, Lighthouse…): así los buscadores
rastrean e indexan las dos versiones por separado. Lo cubre
`tests/locale-redirect.test.ts`.

El selector ES / EN es un enlace normal (`<a hreflang>`) a la otra versión, así
que también funciona sin JavaScript.

## Cómo funciona

- El HTML estático (`output: "export"`) se genera en los dos idiomas (`out/` y
  `out/en/`), con título, descripción, `canonical` y `hreflang` propios
  (ver `docs/seo.md`).
- Fechas, números y precios usan `Intl` con `es-ES` o `en-GB`
  (`lib/i18n/format.ts`).

## Dónde están los textos

```
locales/
  es/                  textos en español (originales)
    components/…       un archivo por componente
    pages/…            un archivo por página
    data/…             datos de los tours
  en/                  la misma estructura, en inglés
```

Cada archivo en inglés se declara como `typeof es`, así que TypeScript avisa si
falta una clave. `npm test` comprueba además que las claves coinciden, que no
hay textos vacíos y que se mantienen los `{0}`, `{1}`…

## Añadir o cambiar un texto

1. Añade la clave en `locales/es/<archivo>.ts`.
2. Añade la misma clave en `locales/en/<archivo>.ts` con la traducción.
3. En el componente, usa `const msg = MESSAGES[useLocale()]` y `{msg.clave}`.
   Para textos con valores variables: `fmt(msg.clave, valor)` con `{0}` en el texto.

No escribas texto visible directamente en los componentes.

## Correos al equipo

Los correos que generan los formularios (`app/api/*`) se escriben en español por
defecto. La variable de entorno `MAIL_LOCALE` (`es` o `en`) cambia ese idioma.
Estas rutas solo funcionan con un servidor Next.js; en el hosting estático no se
ejecutan.
