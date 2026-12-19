export type Locale = 'ja' | 'en' | 'zh-cn'

export const locales: readonly Locale[] = ['ja', 'en', 'zh-cn'] as const
export const defaultLocale = 'ja' as const

export interface LocaleMeta {
  label: string
  shortLabel: string
  htmlLang: string
  hreflang: string
}

export const localeMeta: Record<Locale, LocaleMeta> = {
  ja: { label: '日本語', shortLabel: 'JA', htmlLang: 'ja', hreflang: 'ja' },
  en: { label: 'English', shortLabel: 'EN', htmlLang: 'en', hreflang: 'en' },
  'zh-cn': { label: '简体中文', shortLabel: '中文', htmlLang: 'zh-CN', hreflang: 'zh-Hans' },
}

const nonDefaultLocales = locales.filter((l): l is Exclude<Locale, 'ja'> => l !== defaultLocale)

function stripBase(pathname: string, base: string): string {
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  const rest = pathname.startsWith(normalizedBase)
    ? pathname.slice(normalizedBase.length)
    : pathname.replace(/^\/+/, '')
  return rest.replace(/^\/+/, '').replace(/\/+$/, '')
}

export function getLocaleFromPathname(pathname: string, base: string): Locale {
  const rest = stripBase(pathname, base)
  for (const locale of nonDefaultLocales) {
    if (rest === locale || rest.startsWith(`${locale}/`)) return locale
  }
  return defaultLocale
}

export function getBaseSlugFromPathname(pathname: string, base: string): string {
  const rest = stripBase(pathname, base)
  for (const locale of nonDefaultLocales) {
    if (rest === locale) return ''
    if (rest.startsWith(`${locale}/`)) {
      return rest.slice(locale.length + 1).replace(/\.html$/, '').replace(/^index$/, '')
    }
  }
  return rest.replace(/\.html$/, '').replace(/^index$/, '')
}

export function localeHref(locale: Locale, slug: string, base: string, migration: boolean): string {
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  if (locale === defaultLocale) {
    return slug === '' ? normalizedBase : `${normalizedBase}${slug}${migration ? '.html' : '/'}`
  }
  if (migration) {
    return `${normalizedBase}${locale}/${slug === '' ? 'index' : slug}.html`
  }
  return slug === '' ? `${normalizedBase}${locale}/` : `${normalizedBase}${locale}/${slug}/`
}
