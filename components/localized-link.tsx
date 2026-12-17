"use client"

import NextLink from "next/link"
import type { ComponentProps } from "react"
import { useLocale } from "@/lib/i18n/provider"
import { isInternalPath, localizePath } from "@/lib/i18n/routes"

type LinkProps = ComponentProps<typeof NextLink>

/**
 * `next/link` que lleva a la página en el idioma actual: en las páginas en
 * inglés, `/destinos` pasa a `/en/destinations/`, etc. Los enlaces externos,
 * las anclas (`#…`) y `mailto:` no cambian.
 */
export default function Link({ href, ...props }: LinkProps) {
  const locale = useLocale()
  const localized = typeof href === "string" && isInternalPath(href) ? localizePath(href, locale) : href
  return <NextLink href={localized} {...props} />
}
