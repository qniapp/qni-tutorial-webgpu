import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  defaultLocale,
  getBaseSlugFromPathname,
  getLocaleFromPathname,
  localeHref,
  localeMeta,
  locales,
} from '../src/i18n/routing.ts'
import { uiStrings } from '../src/i18n/ui.ts'

test('locales and metadata cover ja, en, zh-cn', () => {
  assert.deepEqual([...locales], ['ja', 'en', 'zh-cn'])
  assert.equal(defaultLocale, 'ja')
  assert.equal(localeMeta.ja.htmlLang, 'ja')
  assert.equal(localeMeta.en.htmlLang, 'en')
  assert.equal(localeMeta['zh-cn'].htmlLang, 'zh-CN')
  assert.equal(localeMeta['zh-cn'].hreflang, 'zh-Hans')
  for (const locale of locales) {
    assert.ok(uiStrings[locale].tocLabel.length > 0)
    assert.ok(uiStrings[locale].prevLabel.length > 0)
    assert.ok(uiStrings[locale].nextLabel.length > 0)
    assert.ok(uiStrings[locale].languageLabel.length > 0)
  }
  for (const locale of ['en', 'zh-cn']) {
    assert.ok(uiStrings[locale].upcomingHeading.length > 0)
    assert.ok(uiStrings[locale].upcomingBody.length > 0)
    assert.ok(uiStrings[locale].upcomingLinkText.length > 0)
  }
})

test('getLocaleFromPathname detects default and prefixed locales', () => {
  const base = '/qni-tutorial-webgpu/'
  assert.equal(getLocaleFromPathname('/qni-tutorial-webgpu/', base), 'ja')
  assert.equal(getLocaleFromPathname('/qni-tutorial-webgpu/qpu/', base), 'ja')
  assert.equal(getLocaleFromPathname('/qni-tutorial-webgpu/en/', base), 'en')
  assert.equal(getLocaleFromPathname('/qni-tutorial-webgpu/en/qpu/', base), 'en')
  assert.equal(getLocaleFromPathname('/qni-tutorial-webgpu/zh-cn/', base), 'zh-cn')
  assert.equal(getLocaleFromPathname('/qni-tutorial-webgpu/zh-cn/quantum_circuit/', base), 'zh-cn')
  // Slugs starting with "en" (like "entanglement") stay Japanese.
  assert.equal(getLocaleFromPathname('/qni-tutorial-webgpu/entanglement/', base), 'ja')
})

test('getBaseSlugFromPathname strips base, locale prefix, and index/.html', () => {
  const base = '/qni-tutorial-webgpu/'
  assert.equal(getBaseSlugFromPathname('/qni-tutorial-webgpu/', base), '')
  assert.equal(getBaseSlugFromPathname('/qni-tutorial-webgpu/qpu/', base), 'qpu')
  assert.equal(getBaseSlugFromPathname('/qni-tutorial-webgpu/en/', base), '')
  assert.equal(getBaseSlugFromPathname('/qni-tutorial-webgpu/en/qpu/', base), 'qpu')
  assert.equal(getBaseSlugFromPathname('/qni-tutorial-webgpu/zh-cn/', base), '')
  assert.equal(getBaseSlugFromPathname('/qni-tutorial-webgpu/zh-cn/qni_intro/', base), 'qni_intro')
  assert.equal(getBaseSlugFromPathname('/qni/en/index.html', '/qni/'), '')
  assert.equal(getBaseSlugFromPathname('/qni/zh-cn/qpu.html', '/qni/'), 'qpu')
})

test('localeHref formats normal and migration URLs cleanly', () => {
  // Normal Astro build
  assert.equal(localeHref('ja', '', '/qni-tutorial-webgpu/', false), '/qni-tutorial-webgpu/')
  assert.equal(localeHref('ja', 'qpu', '/qni-tutorial-webgpu/', false), '/qni-tutorial-webgpu/qpu/')
  assert.equal(localeHref('en', '', '/qni-tutorial-webgpu/', false), '/qni-tutorial-webgpu/en/')
  assert.equal(localeHref('en', 'qpu', '/qni-tutorial-webgpu/', false), '/qni-tutorial-webgpu/en/qpu/')
  assert.equal(localeHref('zh-cn', '', '/qni-tutorial-webgpu/', false), '/qni-tutorial-webgpu/zh-cn/')
  assert.equal(localeHref('zh-cn', 'qni_intro', '/qni-tutorial-webgpu/', false), '/qni-tutorial-webgpu/zh-cn/qni_intro/')

  // Migration build (/qni/*.html)
  assert.equal(localeHref('ja', '', '/qni/', true), '/qni/')
  assert.equal(localeHref('ja', 'qpu', '/qni/', true), '/qni/qpu.html')
  assert.equal(localeHref('en', '', '/qni/', true), '/qni/en/index.html')
  assert.equal(localeHref('en', 'qpu', '/qni/', true), '/qni/en/qpu.html')
  assert.equal(localeHref('zh-cn', '', '/qni/', true), '/qni/zh-cn/index.html')
  assert.equal(localeHref('zh-cn', 'qni_intro', '/qni/', true), '/qni/zh-cn/qni_intro.html')
})
