import { isPorted } from './toc'
import { defaultLocale, isLocalePageAvailable, localeHref, type Locale } from '../i18n/locales'

const migration = Boolean(import.meta.env.PUBLIC_QNI_TUTORIAL_MIGRATION)
const base = import.meta.env.BASE_URL
// All sections are now synced into the legacy tutorial navigation.
const newOnly = new Set<string>()

export const isAvailable = (slug: string, locale: Locale = defaultLocale): boolean => {
  if (locale !== defaultLocale) return isLocalePageAvailable(locale, slug)
  return migration ? !newOnly.has(slug) : isPorted(slug)
}

export const href = (slug: string, locale: Locale = defaultLocale): string =>
  localeHref(locale, slug, base, migration)
