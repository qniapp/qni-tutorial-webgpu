import { test } from 'node:test'
import assert from 'node:assert/strict'
import { collectTests, planShards, testKey } from '../scripts/plan-shards.mjs'
import { collectDurations } from '../scripts/update-playwright-durations.mjs'

const t = (file, ...titlePath) => ({ file, titlePath })

test('collectTests keeps describe titles even though describe suites also carry file', () => {
  // Real Playwright JSON reports set `file` on nested describe suites too.
  const report = { suites: [{ title: 'a.spec.ts', file: 'a.spec.ts', specs: [{ title: 'one', tests: [{}] }], suites: [
    { title: '390px', file: 'a.spec.ts', specs: [{ title: 'two', tests: [{}, {}] }], suites: [
      { title: 'DPR2', file: 'a.spec.ts', specs: [{ title: 'three', tests: [{}] }] },
    ] },
  ] }] }
  assert.deepEqual(collectTests(report).map(testKey),
    ['a.spec.ts › one', 'a.spec.ts › 390px › two', 'a.spec.ts › 390px › two', 'a.spec.ts › 390px › DPR2 › three'])
})

test('every test lands in exactly one shard', () => {
  const tests = Array.from({ length: 50 }, (_, i) => t(`f${i % 7}.spec.ts`, `test ${i}`))
  const plan = planShards(tests, {}, 6)
  const keys = plan.flatMap(shard => shard.keys)
  assert.equal(keys.length, tests.length)
  assert.deepEqual([...keys].sort(), tests.map(testKey).sort())
})

test('a slow file is spread across shards instead of clustering', () => {
  const durations = {}
  const tests = []
  for (let i = 0; i < 12; i++) { tests.push(t('gpu.spec.ts', `chunk ${i}`)); durations[testKey(tests.at(-1))] = 15 }
  for (let i = 0; i < 60; i++) { tests.push(t('fast.spec.ts', `case ${i}`)); durations[testKey(tests.at(-1))] = 1 }
  const plan = planShards(tests, durations, 6)
  const loads = plan.map(shard => shard.load)
  assert.ok(Math.max(...loads) - Math.min(...loads) <= 1, `unbalanced loads: ${loads}`)
  for (const shard of plan) assert.equal(shard.keys.filter(key => key.startsWith('gpu.spec.ts')).length, 2)
})

test('unknown tests weigh the median measured duration', () => {
  const durations = { 'a.spec.ts › x': 1, 'a.spec.ts › y': 3, 'a.spec.ts › z': 100 }
  const plan = planShards([t('a.spec.ts', 'new')], durations, 1)
  assert.equal(plan[0].load, 3)
})

test('tests sharing a title path form one unit and one --test-list line', () => {
  const plan = planShards([t('a.spec.ts', 'same'), t('a.spec.ts', 'same')], { 'a.spec.ts › same': 2 }, 2)
  assert.deepEqual(plan.map(shard => shard.keys), [['a.spec.ts › same'], []])
  assert.equal(plan[0].load, 4)
})

test('the plan is deterministic regardless of input order', () => {
  const tests = Array.from({ length: 30 }, (_, i) => t(`f${i % 4}.spec.ts`, `t${i}`))
  const durations = Object.fromEntries(tests.map((test, i) => [testKey(test), (i * 7) % 5 + 1]))
  assert.deepEqual(planShards(tests, durations, 5), planShards([...tests].reverse(), durations, 5))
})

for (const title of [' leading space', 'trailing ', 'has › delimiter', '']) {
  test(`rejects a title --test-list cannot select: ${JSON.stringify(title)}`, () => {
    assert.throws(() => planShards([t('a.spec.ts', title)], {}, 2), /cannot be selected by --test-list/)
  })
}

test('collectDurations sums retries and repeated title paths', () => {
  const report = { suites: [{ title: 'a.spec.ts', file: 'a.spec.ts', specs: [
    { title: 'flaky', tests: [{ results: [{ duration: 1000 }, { duration: 2500 }] }] },
    { title: 'twice', tests: [{ results: [{ duration: 500 }] }, { results: [{ duration: 700 }] }] },
  ], suites: [{ title: '390px', file: 'a.spec.ts', specs: [{ title: 'nested', tests: [{ results: [{ duration: 250 }] }] }] }] }] }
  assert.deepEqual(Object.fromEntries(collectDurations(report)),
    { 'a.spec.ts › flaky': 3.5, 'a.spec.ts › twice': 1.2, 'a.spec.ts › 390px › nested': 0.25 })
})
