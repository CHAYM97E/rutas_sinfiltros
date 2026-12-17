import type { Metadata } from "next"
import { JsonLd } from "@/components/json-ld"
import { pageMetadata } from "@/lib/seo/metadata"
import { pageJsonLd } from "@/lib/seo/schema"
import PageContent from "./content"

const PAGE_ID = "tour:tanger-a-marrakech-via-merzouga-5-dias"

export const metadata: Metadata = pageMetadata(PAGE_ID, "es")

export default function Page() {
  return (
    <>
      <JsonLd data={pageJsonLd(PAGE_ID, "es")} />
      <PageContent />
    </>
  )
}
