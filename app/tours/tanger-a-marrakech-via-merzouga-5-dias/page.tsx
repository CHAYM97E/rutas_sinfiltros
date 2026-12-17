import type { Metadata } from "next"
import PageContent from "./content"

export const metadata: Metadata = {
  title: "Del Norte Azul a las Dunas del Sahara | 5 Días Tour Privado",
  description:
    "Un gran viaje de lujo de 5 días desde Tánger pasando por Chefchaouen, Fez, el desierto del Sahara y Ait Ben Haddou hasta llegar a la vibrante ciudad de Marrakech.",
}

export default function Page() {
  return <PageContent />
}
