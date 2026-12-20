import { toc, type TocChapter } from '../data/toc'
import { defaultLocale, isLocalePageAvailable, type Locale } from './locales'

const localizedChapters: Record<Exclude<Locale, 'ja'>, TocChapter[]> = {
  en: [
    {
      title: 'Introduction',
      pages: [
        { title: 'Getting Started', slug: '' },
        { title: 'What is a QPU?', slug: 'qpu' },
        { title: 'What Are QPUs Good At?', slug: 'what_qpu_do_faster' },
        { title: 'Quantum Circuits', slug: 'quantum_circuit' },
        { title: 'Getting Started with Qni', slug: 'qni_intro' },
      ],
    },
    {
      title: 'Qubits',
      pages: [
        { title: 'Probabilistic Bits', slug: 'p_bit' },
        { title: 'Superposition', slug: 'superposition' },
        { title: 'Qubits', slug: 'qubit' },
        { title: 'Phase', slug: 'phase' },
        { title: 'State Vector Notation', slug: 'circle_notation' },
      ],
    },
  ],
  'zh-cn': [
    {
      title: '简介',
      pages: [
        { title: '前言', slug: '' },
        { title: '什么是 QPU？', slug: 'qpu' },
        { title: 'QPU 擅长什么？', slug: 'what_qpu_do_faster' },
        { title: '量子电路', slug: 'quantum_circuit' },
        { title: 'Qni 入门', slug: 'qni_intro' },
      ],
    },
    {
      title: '量子比特',
      pages: [
        { title: '概率比特', slug: 'p_bit' },
        { title: '叠加态', slug: 'superposition' },
        { title: '量子比特', slug: 'qubit' },
        { title: '相位', slug: 'phase' },
        { title: '状态向量表示', slug: 'circle_notation' },
      ],
    },
  ],
}

/**
 * Returns the chapter/page TOC for the given locale.
 * Japanese returns the full original TOC; other locales include only chapters
 * and pages whose localized Astro files exist.
 */
export function getToc(locale: Locale): TocChapter[] {
  if (locale === 'ja') return toc
  return localizedChapters[locale]
    .map(chapter => ({
      ...chapter,
      pages: chapter.pages.filter(page => isLocalePageAvailable(locale, page.slug)),
    }))
    .filter(chapter => chapter.pages.length > 0)
}
