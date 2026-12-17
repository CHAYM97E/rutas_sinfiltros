import type { Metadata } from "next"
import { JsonLd } from "@/components/json-ld"
import { pageMetadata } from "@/lib/seo/metadata"
import { pageJsonLd } from "@/lib/seo/schema"
import PageContent from "@/app/(es)/tours/casablanca-a-desierto-4-dias/content"

const PAGE_ID = "tour:casablanca-a-desierto-4-dias"

export const metadata: Metadata = pageMetadata(PAGE_ID, "en")

export default function Page() {
  return (
    <>
      <JsonLd data={pageJsonLd(PAGE_ID, "en")} />
      <PageContent />
    </>
  )
}
