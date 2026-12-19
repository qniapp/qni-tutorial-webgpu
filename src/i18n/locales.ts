import { defaultLocale, locales, type Locale } from './routing'

export * from './routing'

const allPageFiles = new Set(Object.keys(import.meta.glob('../pages/**/*.astro')))

export function isLocalePageAvailable(locale: Locale, slug: string): boolean {
  const fileName = slug === '' ? 'index' : slug
  const path = locale === defaultLocale
    ? `../pages/${fileName}.astro`
    : `../pages/${locale}/${fileName}.astro`
  return allPageFiles.has(path)
}

export function getAvailableLocalesForSlug(slug: string): Locale[] {
  return locales.filter(locale => isLocalePageAvailable(locale, slug))
}
