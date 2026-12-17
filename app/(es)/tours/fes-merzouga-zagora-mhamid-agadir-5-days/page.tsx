import type { Metadata } from "next"
import { JsonLd } from "@/components/json-ld"
import { pageMetadata } from "@/lib/seo/metadata"
import { pageJsonLd } from "@/lib/seo/schema"
import PageContent from "./content"

const PAGE_ID = "tour:fes-merzouga-zagora-mhamid-agadir-5-days"

export const metadata: Metadata = pageMetadata(PAGE_ID, "es")

export default function Page() {
  return (
    <>
      <JsonLd data={pageJsonLd(PAGE_ID, "es")} />
      <PageContent />
    </>
  )
}
