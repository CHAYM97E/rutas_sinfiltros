import { Poppins } from "next/font/google"

/** Tipografía del sitio (compartida por los layouts raíz y la página 404). */
export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
})
