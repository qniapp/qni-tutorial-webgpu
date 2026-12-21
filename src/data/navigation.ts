import { isPorted } from './toc'
import { defaultLocale, isLocalePageAvailable, localeHref, type Locale } from '../i18n/locales'

const migration = Boolean(import.meta.env.PUBLIC_QNI_TUTORIAL_MIGRATION)
const base = import.meta.env.BASE_URL
// These additions are not yet synced into the legacy tutorial navigation.
const newOnly = new Set([
  'tensor_product_state', 'tensor_product_gates', 'entangled_state',
  'bell_inequality_e91',
  'uncompute',
  'deutsch_algorithm', 'deutsch_jozsa_algorithm', 'simons_algorithm',
  'complexity_classes',
  'decoherence', 'bit_flip_code', 'phase_flip_code',
])

export const isAvailable = (slug: string, locale: Locale = defaultLocale): boolean => {
  if (locale !== defaultLocale) return isLocalePageAvailable(locale, slug)
  return migration ? !newOnly.has(slug) : isPorted(slug)
}

export const href = (slug: string, locale: Locale = defaultLocale): string =>
  localeHref(locale, slug, base, migration)
