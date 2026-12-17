import type { Metadata } from "next"
import PageContent from "./content"

export const metadata: Metadata = {
  title: "Destinos de Marruecos | Ruta Sin Filtros",
  description:
    "Descubre los mejores destinos de Marruecos: Marrakech, Fez, Merzouga, Chefchaouen, Essaouira, Ouarzazate, Rabat y las Gargantas del Dades. Explora el país con guías locales.",
  openGraph: {
    title: "Destinos de Marruecos | Ruta Sin Filtros",
    description:
      "Descubre ciudades imperiales, pueblos amazigh, montañas, costa atlántica y las dunas del Sahara.",
  },
}

export default function Page() {
  return <PageContent />
}
