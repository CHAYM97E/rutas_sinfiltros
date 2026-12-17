import { serializeJsonLd } from "@/lib/seo/schema-ids"

/** Datos estructurados Schema.org en el HTML generado. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
}
