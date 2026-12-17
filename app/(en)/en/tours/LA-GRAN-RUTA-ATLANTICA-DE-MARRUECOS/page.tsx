import type { Metadata } from "next"
import { JsonLd } from "@/components/json-ld"
import { pageMetadata } from "@/lib/seo/metadata"
import { pageJsonLd } from "@/lib/seo/schema"
import PageContent from "@/app/(es)/tours/LA-GRAN-RUTA-ATLANTICA-DE-MARRUECOS/content"

const PAGE_ID = "tour:LA-GRAN-RUTA-ATLANTICA-DE-MARRUECOS"

export const metadata: Metadata = pageMetadata(PAGE_ID, "en")

export default function Page() {
  return (
    <>
      <JsonLd data={pageJsonLd(PAGE_ID, "en")} />
      <PageContent />
    </>
  )
}
