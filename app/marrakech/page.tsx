import type { Metadata } from "next"
import PageContent from "./content"

export const metadata: Metadata = {
  title: "Sobre nosotros",
  description:
    "Conoce a Sueños en Marruecos: un equipo local amazigh de Merzouga dedicado a compartir experiencias auténticas de Marruecos con viajeros de todo el mundo.",
}

export default function Page() {
  return <PageContent />
}
