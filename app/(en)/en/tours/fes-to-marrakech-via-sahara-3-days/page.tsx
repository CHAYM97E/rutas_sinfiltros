import type { Metadata } from "next"
import { JsonLd } from "@/components/json-ld"
import { pageMetadata } from "@/lib/seo/metadata"
import { pageJsonLd } from "@/lib/seo/schema"
import PageContent from "@/app/(es)/tours/fes-to-marrakech-via-sahara-3-days/content"

const PAGE_ID = "tour:fes-to-marrakech-via-sahara-3-days"

export const metadata: Metadata = pageMetadata(PAGE_ID, "en")

export default function Page() {
  return (
    <>
      <JsonLd data={pageJsonLd(PAGE_ID, "en")} />
      <PageContent />
    </>
  )
}
