import { expect, test } from '@playwright/test'
import original from './fixtures/original-navigation.json' with { type: 'json' }

// Chapters added after the port, inserted after the given original chapter title.
const addedChapters: [string, { title: string, pages: { title: string, slug: string }[] }][] = [
  ['QPU 命令その 1', {
    title: '1 量子ビットの数学',
    pages: [
      { title: '振幅の長さと確率', slug: 'amplitude_probability' },
      { title: '全体位相と相対位相', slug: 'global_relative_phase' },
      { title: '基底と内積', slug: 'basis_inner_product' },
      { title: '行列と随伴', slug: 'matrix_adjoint' },
      { title: 'ユニタリと観測量', slug: 'unitary_observable' },
      { title: '非可換性と不確定性', slug: 'uncertainty_principle' },
    ],
  }],
  ['QPU 命令その 2', {
    title: '複数量子ビットの数学',
    pages: [
      { title: '積状態の振幅表', slug: 'tensor_product_state' },
      { title: 'ゲートのテンソル積', slug: 'tensor_product_gates' },
      { title: '積に分けられない状態', slug: 'entangled_state' },
    ],
  }],
  ['論理演算', {
    title: 'はじめての量子アルゴリズム',
    pages: [
      { title: 'ドイッチュのアルゴリズム', slug: 'deutsch_algorithm' },
      { title: 'ドイッチュ＝ジョサのアルゴリズム', slug: 'deutsch_jozsa_algorithm' },
      { title: 'サイモンのアルゴリズム', slug: 'simons_algorithm' },
    ],
  }],
  ['ショアの因数分解', {
    title: 'ノイズと量子誤り訂正',
    pages: [
      { title: 'デコヒーレンス', slug: 'decoherence' },
      { title: 'ビット反転誤り訂正', slug: 'bit_flip_code' },
      { title: '位相反転誤り訂正', slug: 'phase_flip_code' },
    ],
  }],
]
// Individual pages added inside existing original chapters: [chapterTitle, afterSlug, page].
const addedPagesInChapters: [string, string, { title: string, slug: string }][] = [
  ['QPU 命令その 1', 'h_gate', { title: '量子干渉', slug: 'quantum_interference' }],
  ['量子テレポーテーション', 'long_distance_entanglement', { title: 'ベルの不等式と E91', slug: 'bell_inequality_e91' }],
  ['算術演算', 'multiplication_circuit', { title: 'ゴミビットとアンコンピュート', slug: 'uncompute' }],
  ['グローバー探索', 'grover_iam_indetail', { title: '計算量クラスの地図', slug: 'complexity_classes' }],
]
const addedPages = [...addedChapters.flatMap(([, ch]) => ch.pages), ...addedPagesInChapters.map(([, , p]) => p)]

function expectedChapters() {
  const chapters = original.chapters.map(chapter => {
    const title = chapter.title.replaceAll('グローヴァー', 'グローバー').replaceAll('グロヴァー', 'グローバー')
    const pages = chapter.pages.map(({ title: t, slug }) => ({
      title: t.replaceAll('グローヴァー', 'グローバー').replaceAll('グロヴァー', 'グローバー').replaceAll('組合わせゲート', '組み合わせゲート'),
      slug,
    }))
    return { title, pages }
  })
  for (const [chapterTitle, afterSlug, newPage] of addedPagesInChapters) {
    const ch = chapters.find(c => c.title === chapterTitle)!
    ch.pages.splice(ch.pages.findIndex(p => p.slug === afterSlug) + 1, 0, newPage)
  }
  for (const [afterChapter, newChapter] of addedChapters) {
    chapters.splice(chapters.findIndex(c => c.title === afterChapter) + 1, 0, newChapter)
  }
  return chapters
}

const ported = new Set([...addedPages.map(page => page.slug), '', 'h_gate', 'qpu', 'what_qpu_do_faster', 'quantum_circuit', 'qni_intro', 'p_bit', 'superposition', 'qubit', 'phase', 'circle_notation', 'cpu_vs_qpu_operations', 'write_operation', 'x_gate', 'phase_gate', 'measurement_operation', 'no_cloning_theorem', 'gate_combination', 'quantum_key_distribution', 'bb84_protocol', 'multi_qubit_circle_notation', 'multi_qubit_superposition', 'multi_qubit_operation', 'operator_pair', 'random_byte_generator', 'bb84_circuit', 'multi_qubit_phase_gate', 'partial_measurement', 'swap_gate', 'cnot_gate', 'swap_from_cnots', 'entanglement', 'disentangle', 'entanglement_operation', 'discriminating_bell_states', 'teleportation_circuit', 'cascading_teleportation', 'long_distance_entanglement', 'cphase', 'increment_circuit', 'decrement_circuit', 'addition_circuit', 'subtraction_circuit', 'multiplication_circuit', 'quantum_logic', 'superdense_coding_circuit', 'superposition_quantum_logic', 'phase_logic', 'phase_logic_combination', 'sat', 'grover_iam', 'grover_iteration', 'multiple_marked_values', 'grover_iam_indetail', 'readout_of_patterns', 'inverse_qft', 'inside_the_qft', 'qft_adder', 'eigenphases', 'quantum_phase_estimation_circuit', 'phase_kickback', 'qpe_output', 'shor_hsp', 'shor_fx', 'shor_r', 'shor_u', 'shor_qft', 'no_cloning_theorem_proof'])

test('sidebar has the original chapters and page order', async ({ page }) => {
  await page.goto('/qni-tutorial-webgpu/h_gate/')
  const nav = page.locator('.sidebar nav')
  await expect(nav).toHaveAttribute('aria-label', '目次')
  const actual = await nav.locator('details').evaluateAll(chapters => chapters.map(chapter => ({
    title: chapter.querySelector('summary')!.textContent!.trim(),
    pages: [...chapter.querySelectorAll('[data-slug]')].map(item => ({ title: item.getAttribute('data-original-title'), slug: item.getAttribute('data-slug') })),
  })))
  expect(actual).toEqual(expectedChapters())
  expect(actual).toHaveLength(15 + addedChapters.length)
  expect(actual.flatMap(chapter => chapter.pages)).toHaveLength(68 + addedPages.length)
})

test('current page is highlighted and only its chapter is open', async ({ page }) => {
  await page.goto('/qni-tutorial-webgpu/h_gate/')
  const current = page.locator('.sidebar [aria-current="page"]')
  await expect(current).toHaveCount(1)
  await expect(current).toHaveText('H ゲート')
  await expect(current).toHaveAttribute('href', '/qni-tutorial-webgpu/h_gate/')
  expect(await page.locator('.sidebar details[open] > summary').allTextContents()).toEqual(['QPU 命令その 1'])
  expect(await current.evaluate(e => getComputedStyle(e).backgroundColor)).toBe('rgb(221, 231, 241)')
  // Original space-y-1 rhythm: 36px rows, 40px pitch.
  const rows = await page.locator('.sidebar details[open] .toc-item').evaluateAll(es => es.map(e => e.getBoundingClientRect()).map(r => ({ top: r.top, height: r.height })))
  expect(rows.every(r => r.height === 36)).toBe(true)
  expect(rows.slice(1).map((r, i) => r.top - rows[i].top)).toEqual(Array(rows.length - 1).fill(40))

  await page.goto('/qni-tutorial-webgpu/')
  await expect(page.locator('.sidebar [aria-current="page"]')).toHaveText('はじめに')
})

test('unported pages are greyed out, inert and marked 未移植', async ({ page }) => {
  await page.goto('/qni-tutorial-webgpu/h_gate/')
  const items = page.locator('.sidebar [data-slug]')
  const all = await items.evaluateAll(es => es.map(e => ({ slug: e.getAttribute('data-slug')!, link: e.localName === 'a', badge: e.querySelector('.toc-badge')?.textContent ?? null, color: getComputedStyle(e).color })))
  for (const item of all) {
    if (ported.has(item.slug)) expect(item).toMatchObject({ link: true, badge: null })
    else expect(item).toMatchObject({ link: false, badge: '未移植', color: 'rgb(183, 181, 172)' })
  }
  expect(all.filter(item => item.link)).toHaveLength(ported.size)
  // Not focusable: tabbing never lands on an unported entry.
  expect(await page.locator('.sidebar .toc-unported').evaluateAll(es => es.every(e => e.tabIndex < 0))).toBe(true)
  // MathJax titles use a plain label instead of raw TeX.
  await expect(page.locator('.sidebar [data-slug="shor_fx"] .toc-label')).toHaveText('aˣ mod(N) の計算')
})

test('narrow screens open and close the drawer without layout shift', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/qni-tutorial-webgpu/h_gate/')
  await expect(page.locator('.sidebar')).toBeHidden()
  const button = page.getByRole('button', { name: '目次を開く' })
  await expect(button).toHaveAttribute('aria-expanded', 'false')
  // Native startup can move viewport focus; measure the document layout,
  // not the viewport-relative position changed by click auto-scrolling.
  const layout = () => page.locator('main').evaluate(e => {
    const r = e.getBoundingClientRect()
    return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height }
  })
  await page.waitForFunction(() => document.documentElement.dataset.mathjax === 'ready')
  const before = await layout()

  await button.click()
  const drawer = page.getByRole('dialog', { name: '目次' })
  await expect(drawer).toBeVisible()
  await expect(button).toHaveAttribute('aria-expanded', 'true')
  await expect(drawer.locator('[aria-current="page"]')).toHaveText('H ゲート')
  await expect(drawer.getByRole('button', { name: '目次を閉じる' })).toBeFocused()
  expect(await layout()).toEqual(before)
  await page.keyboard.press('Escape')
  await expect(drawer).toBeHidden()
  await expect(button).toHaveAttribute('aria-expanded', 'false')
  await expect(button).toBeFocused()

  await button.click()
  await page.mouse.click(380, 400)
  await expect(drawer).toBeHidden()

  await button.click()
  await drawer.getByRole('button', { name: '目次を閉じる' }).click()
  await expect(drawer).toBeHidden()
})

for (const width of [1280, 390]) {
  test(`chapter 1 sidebar entries fit on one line at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/qni-tutorial-webgpu/amplitude_probability/')
    await page.evaluate(() => document.fonts.ready)
    if (width < 1024) await page.getByRole('button', { name: '目次を開く' }).click()
    const nav = width < 1024 ? page.getByRole('dialog', { name: '目次' }) : page.locator('.sidebar')
    const chapter = nav.locator('details').filter({ has: page.locator('summary', { hasText: /^1 量子ビットの数学$/ }) })
    await expect(chapter).toHaveAttribute('open', '')
    const labels = await chapter.locator('.toc-label').evaluateAll(elements => elements.map(element => {
      const range = document.createRange()
      range.selectNodeContents(element)
      const rects = [...range.getClientRects()]
      return {
        text: element.textContent,
        lines: new Set(rects.map(rect => rect.top)).size,
        fits: element.scrollWidth <= element.clientWidth,
        height: element.getBoundingClientRect().height,
        lineHeight: parseFloat(getComputedStyle(element).lineHeight),
      }
    }))
    expect(labels.length).toBeGreaterThan(0)
    for (const label of labels) {
      expect(label.lines, label.text!).toBe(1)
      expect(label.fits, label.text!).toBe(true)
      expect(label.height, label.text!).toBeLessThanOrEqual(label.lineHeight)
    }
  })
}

test('wide screens show a sticky sidebar and no menu button', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/qni-tutorial-webgpu/h_gate/')
  await expect(page.getByRole('button', { name: '目次を開く' })).toBeHidden()
  const box = await page.locator('.sidebar').boundingBox()
  expect(box).toMatchObject({ x: 0, y: 0, width: 256, height: 900 })
  await page.mouse.wheel(0, 2000)
  await expect.poll(() => page.locator('.sidebar').evaluate(e => e.getBoundingClientRect().top)).toBe(0)
  await expect(page.getByRole('link', { name: 'GitHub で Qni を見る', exact: true })).toHaveAttribute('href', 'https://github.com/qniapp/qni')
  await expect(page.locator('.site-header .brand-qni')).toHaveText('Qni')
  await expect(page.locator('.site-header .brand-tutorial')).toHaveText('TUTORIAL')
})
