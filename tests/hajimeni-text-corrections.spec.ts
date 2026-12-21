import { expect, test } from '@playwright/test'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

test('all source pages and navigation use the approved Grover spelling', () => {
  function check(directory: string) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name)
      if (entry.isDirectory()) check(path)
      else expect(readFileSync(path, 'utf8'), path).not.toMatch(/グローヴァー|グロヴァー/)
    }
  }
  check('src')
})

for (const width of [390, 1440]) {
  test(`introduction has corrected wording without Japanese sentence spaces at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/qni-tutorial-webgpu/')
    const paragraphs = await page.locator('main p').allTextContents()
    const text = paragraphs.join('\n').replace(/\s+/g, ' ')
    for (const expected of [
      '量子コンピュータのアイデア',
      '「自然は古典的じゃないんだ、ちくしょう。自然を［コンピューターで］シミュレーションしたいなら、そのシミュレーションも量子力学的なものにしたほうがいい。」',
      '量子コンピュータと従来のコンピュータ (古典コンピュータ) では、ビットの作り方が違います。',
      '量子探索なら、巨大なリストの中から目当てのものを少ない回数で探せます。',
      '有望なアルゴリズムはありますが、今の量子コンピュータはまだ安定して長い計算をこなせません。実機では計算中にエラーが発生し、計算が長くなるほどエラーが積み重なってしまいます。このため、現在の実機ではごく小規模なプログラムしか安定して動かせません。',
      '学んだことは Qni でその場ですぐ試せます。',
      'を、下の例のようにあちこちに用意しています。下の Qni でも実験できます。ドラッグアンドドロップで量子プログラムを好きにいじってみましょう。',
      '従来のコンピュータにおける最も単純なビットは、原理的には電磁気学に基づいたコンデンサとして実装できます。',
      'コンデンサに溜まった電荷の量に応じて、ビットの値が 0 か 1 に決まります。',
      '量子のビットは 0 か 1 のどちらか一方だけではありません。たとえば電子スピンの向きを変えると、0 多め・1 少なめやちょうど半々など、さまざまな割合で 0 と 1 が重なり合った「重ね合わせ」の状態をとれます。',
      '一方で、量子コンピューターは原子や電子、光子の量子的な状態をビットとして使えます',
      '一方、量子探索アルゴリズムなら、目当てのカードがどこにあっても、正解かどうかの判定を 1,000 回ほど繰り返すと、高い確率で見つかります。このように、量子探索アルゴリズムは巨大なリストの中から特定のアイテムを効率的に探索できます',
      '桁違いに速く',
      '十分な規模の誤り耐性量子コンピュータ',
      'が実現すれば、現在広く普及している公開鍵暗号を破れます',
      'この時点では量子コンピュータの実機はまだ存在しませんでしたが、ハードウェアの完成を待たずに理論とアルゴリズムの開発が先行して進みました。',
      'あってもいいのではないでしょうか?',
      'ラブ・グローバー',
      '特定の数学問題 (長さ数百桁の数の因数分解など) を',
      '一問一答形式',
      'オープンソースの量子コンピュータシミュレータ',
      '。そのきっかけ',
      '計算の高速化です。重ね合わせといった量子の不思議な振舞い',
      'John Preskill,',
      'Quantum computing 40 years later',
      'Lov K. Grover,',
      'Quantum Computer',
      'Python や JavaScript',
    ]) expect(text).toContain(expected)
    expect(text).not.toMatch(/情報の扱い方にあります|内部構造は|古典物理学、より正確には電磁気学で説明できます|電磁気学に基づいたトランジスタ|シミューレータ|基いた|アイディア|ロブ・グローバー|1 問 1 答形式|オープンソースな|株価の下落|指数関数的に速く|約 1,000 回|暗号解読者を阻止できません/)
    const semiconductorNote = page.locator('#margin-note-semiconductor + .margin-note')
    await expect(semiconductorNote).toHaveText('現在のコンピュータは、ビットの実装にトランジスタなどの半導体素子を使います。半導体の仕組み自体を説明するには量子力学が必要ですが、計算の原理（ビットの表現や論理演算）は古典物理学（電磁気学）だけで説明できます。')
    const semiconductorToggle = page.locator('label[for="margin-note-semiconductor"]')
    await expect(semiconductorToggle).toHaveClass(/margin-note--numbered/)
    if (width === 390) {
      await expect(semiconductorNote).toBeHidden()
      await semiconductorToggle.click()
      await expect(semiconductorNote).toBeVisible()
      await semiconductorToggle.click()
      await expect(semiconductorNote).toBeHidden()
    } else {
      await expect(semiconductorNote).toBeVisible()
    }
    const feynmanNote = page.locator('#margin-note-feynman + .margin-note')
    await expect(feynmanNote).toHaveText('Richard P. Feynman, Simulating Physics with Computers, International Journal of Theoretical Physics 21, 467–488 (1982), p. 486。［ ］内は文脈を明確にするための訳者による補足')
    await expect(feynmanNote).not.toContainText('（意訳）')
    await expect(feynmanNote.locator('a')).toHaveAttribute('href', 'https://doi.org/10.1007/BF02650179')
    await expect(page.locator('capacitor-bit-explorer figure')).toHaveAttribute('aria-label', /ビットの実装例であるコンデンサ/)
    await expect(page.locator('img[src$="search_quantum.svg"]')).toHaveAttribute('alt', /約 1,000 回の判定/)
    await expect(page.locator('.page-title-block .lede')).toHaveText('実践で学ぶ量子コンピュータプログラミング')
    await expect(page.locator('main h2')).toHaveText([
      '量子コンピュータとは',
      'なぜ難しく感じるのか',
      'このチュートリアルの特長',
      'クイズ',
      'フィードバックを歓迎します',
    ])
    await expect(page.locator('#margin-note-qni + .margin-note a').first()).toHaveAttribute('href', /^https:\/\/qniapp\.github\.io\/qni-webgpu\/#/)
    await expect(page.locator('main h3')).toHaveText([
      '複雑な数学なしで学べる', 'Qni で実験できる', 'クイズで定着する',
    ])
    const lead = page.locator('.content-with-margin > p').first()
    await expect(lead).toHaveText('複雑な数学なしで、量子コンピュータプログラミングを学びましょう。Qni で実験しながら動きを確かめ、クイズで学んだことを定着させます。')
    expect(await lead.evaluate(element => {
      const heading = element.parentElement?.querySelector('h2')
      return !!heading && !!(element.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING)
    })).toBe(true)
    expect(text).toContain('電卓がわりにも使えます')
    expect(text).not.toContain('電卓がわりとしてちょっとした計算にも役立ちます')
    // A floated note is a separate passage: do not concatenate its final
    // sentence with the surrounding paragraph when checking sentence spacing.
    const passages = await page.locator('main p, main .margin-note').evaluateAll(elements => elements.map(element => {
      const copy = element.cloneNode(true) as HTMLElement
      copy.querySelectorAll('.margin-note').forEach(note => note.remove())
      return copy.textContent ?? ''
    }))
    for (const passage of passages) expect(passage).not.toMatch(/。[\t\n\r ]+[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u)
    await expect(page.locator('.sidebar summary').filter({ hasText: 'グローバー探索' })).toHaveCount(1)
  })
}
