# Idiomas del sitio (español / inglés)

El sitio se muestra en **español** o en **inglés**.

## Cómo se elige el idioma

1. Si el visitante eligió un idioma con el selector **ES / EN** del menú, se usa
   ese idioma. La elección se guarda en `localStorage` (clave `rsf-locale`) y
   manda en las visitas siguientes.
2. Si no eligió nada, se mira el idioma preferido del navegador
   (`navigator.languages[0]`): español (`es`, `es-ES`, `es-MX`…) → español;
   **cualquier otro idioma** (inglés, francés, árabe…) → inglés.

El inglés es el idioma de reserva. La lógica está en `lib/i18n/detect.ts` y la
cubren los tests de `tests/i18n.test.ts`.

## Cómo funciona

- El HTML estático (`output: "export"`) se genera en español, el contenido
  original del sitio, así que los buscadores siguen viendo la versión en español.
- En el navegador, `LocaleProvider` (`lib/i18n/provider.tsx`) aplica el idioma
  al cargar. Un pequeño script en `app/layout.tsx` oculta la página un instante
  cuando el idioma no es el español, para que no se vea el texto español antes
  de cambiar (como máximo 2,5 s).
- El título y la descripción de la pestaña se traducen con
  `lib/i18n/document-metadata.tsx`.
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
