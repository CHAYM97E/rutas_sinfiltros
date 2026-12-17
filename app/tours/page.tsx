import type { Metadata } from "next"
import PageContent from "./content"

export const metadata: Metadata = {
  title: "Morocco Tours & Desert Experiences | Private & Luxury",
  description:
    "Browse our collection of private Morocco tours. From Sahara  adventures to imperial city explorations, find your perfect Moroccan journey.",
}

export default function Page() {
  return <PageContent />
}
