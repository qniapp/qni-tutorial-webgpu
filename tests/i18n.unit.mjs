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
import { readFileSync } from 'node:fs'
import { uiStrings } from '../src/i18n/ui.ts'
import {
  amplificationDiagramStrings,
  amplitudeRadiusStrings,
  capacitorBitStrings,
  complexArgumentStrings,
  complexPlaneStrings,
  logicIllustrationStrings,
  matrixMultiplicationStrings,
  phaseComparisonStrings,
  probabilisticBitLabStrings,
  probabilityLineStrings,
  quantumBitStrings,
  qubitStateStrings,
  relativePhaseStrings,
  ryExplorerStrings,
  superpositionCircleStrings,
} from '../src/i18n/explorers.ts'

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

test('explorer strings and intro diagram dictionary cover all locales with matching keys', () => {
  const jaCapKeys = Object.keys(capacitorBitStrings.ja).sort()
  const jaQubKeys = Object.keys(quantumBitStrings.ja).sort()
  const jaMatKeys = Object.keys(matrixMultiplicationStrings.ja).sort()
  const jaProbLineKeys = Object.keys(probabilityLineStrings.ja).sort()
  const jaProbLabKeys = Object.keys(probabilisticBitLabStrings.ja).sort()
  const jaSupCircleKeys = Object.keys(superpositionCircleStrings.ja).sort()
  const jaQubitStateKeys = Object.keys(qubitStateStrings.ja).sort()
  const jaRelPhaseKeys = Object.keys(relativePhaseStrings.ja).sort()
  const jaAmpDiagKeys = Object.keys(amplificationDiagramStrings.ja).sort()
  const jaComplexArgKeys = Object.keys(complexArgumentStrings.ja).sort()
  const jaAmpRadKeys = Object.keys(amplitudeRadiusStrings.ja).sort()
  const jaComplexPlaneKeys = Object.keys(complexPlaneStrings.ja).sort()
  const jaRyKeys = Object.keys(ryExplorerStrings.ja).sort()
  const jaPhaseCompKeys = Object.keys(phaseComparisonStrings.ja).sort()
  const jaLogicKeys = Object.keys(logicIllustrationStrings.ja).sort()
  const diagrams = JSON.parse(readFileSync('src/i18n/diagrams.json', 'utf8'))
  const jaDiagNames = Object.keys(diagrams.ja).sort()
  assert.equal(jaDiagNames.length, 21)
  for (const locale of locales) {
    assert.deepEqual(Object.keys(capacitorBitStrings[locale]).sort(), jaCapKeys)
    assert.deepEqual(Object.keys(quantumBitStrings[locale]).sort(), jaQubKeys)
    assert.deepEqual(Object.keys(matrixMultiplicationStrings[locale]).sort(), jaMatKeys)
    assert.deepEqual(Object.keys(probabilityLineStrings[locale]).sort(), jaProbLineKeys)
    assert.deepEqual(Object.keys(probabilisticBitLabStrings[locale]).sort(), jaProbLabKeys)
    assert.deepEqual(Object.keys(superpositionCircleStrings[locale]).sort(), jaSupCircleKeys)
    assert.deepEqual(Object.keys(qubitStateStrings[locale]).sort(), jaQubitStateKeys)
    assert.deepEqual(Object.keys(relativePhaseStrings[locale]).sort(), jaRelPhaseKeys)
    assert.deepEqual(Object.keys(amplificationDiagramStrings[locale]).sort(), jaAmpDiagKeys)
    assert.deepEqual(Object.keys(complexArgumentStrings[locale]).sort(), jaComplexArgKeys)
    assert.deepEqual(Object.keys(amplitudeRadiusStrings[locale]).sort(), jaAmpRadKeys)
    assert.deepEqual(Object.keys(complexPlaneStrings[locale]).sort(), jaComplexPlaneKeys)
    assert.deepEqual(Object.keys(ryExplorerStrings[locale]).sort(), jaRyKeys)
    assert.deepEqual(Object.keys(phaseComparisonStrings[locale]).sort(), jaPhaseCompKeys)
    assert.deepEqual(Object.keys(logicIllustrationStrings[locale]).sort(), jaLogicKeys)
    assert.deepEqual(Object.keys(diagrams[locale]).sort(), jaDiagNames)
    for (const name of jaDiagNames) {
      assert.deepEqual(Object.keys(diagrams[locale][name]).sort(), Object.keys(diagrams.ja[name]).sort())
    }
  }
})
