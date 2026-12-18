#!/usr/bin/env node
// Duration-balanced Playwright sharding.
//
// Playwright's --shard splits tests by count into contiguous file-ordered
// blocks, so slow files cluster in one shard. This planner instead assigns
// every test to a shard by measured duration (LPT: heaviest first, into the
// currently lightest shard) and writes a --test-list file for one shard.
// Every CI job recomputes the same deterministic plan from the same commit,
// so each test runs in exactly one shard without coordination between jobs.
//
//   node scripts/plan-shards.mjs --total 18 --index 3 --out /tmp/shard.txt
//   pnpm exec playwright test --test-list /tmp/shard.txt
//
// Refresh measured durations from a CI run's JSON reports with
// scripts/update-playwright-durations.mjs.
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const DELIMITER = ' › '

// Key format is the --test-list line format: file › describe… › title.
export const testKey = test => [test.file, ...test.titlePath].join(DELIMITER)

// Visit every test of a Playwright JSON report. Top-level suites are files
// (their title is the path); every nested suite is a describe, which also
// carries `file`, so nesting depth, not `file`, tells the two apart.
export function forEachTest(report, visit) {
  const walk = (suite, file, titlePath) => {
    for (const spec of suite.specs ?? []) {
      for (const test of spec.tests ?? []) visit({ file, titlePath: [...titlePath, spec.title] }, test)
    }
    for (const child of suite.suites ?? []) walk(child, file, [...titlePath, child.title])
  }
  for (const fileSuite of report.suites ?? []) walk(fileSuite, fileSuite.file ?? fileSuite.title, [])
}

// Flatten a `playwright test --list --reporter=json` report into tests.
export function collectTests(report) {
  const tests = []
  forEachTest(report, test => tests.push(test))
  return tests
}

// --test-list trims tokens and splits on the delimiter; reject titles it
// cannot reproduce, or such tests would silently drop out of every shard.
export function assertRepresentable(tests) {
  for (const test of tests) {
    for (const part of [test.file, ...test.titlePath]) {
      if (!part || part !== part.trim() || part.includes('›') || part.includes('\n')) {
        throw new Error(`Test cannot be selected by --test-list (rename it): ${JSON.stringify(testKey(test))}`)
      }
    }
  }
}

const median = values => {
  if (!values.length) return 1
  const sorted = [...values].sort((a, b) => a - b)
  const middle = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2
}

// Returns `total` arrays of keys. Identical keys (tests that share a full
// title path) are one --test-list line, so they form one unit.
export function planShards(tests, durations, total) {
  if (!Number.isInteger(total) || total < 1) throw new Error(`Invalid shard total: ${total}`)
  assertRepresentable(tests)
  const fallback = median(Object.values(durations))
  const units = new Map()
  for (const test of tests) {
    const key = testKey(test)
    units.set(key, (units.get(key) ?? 0) + (durations[key] ?? fallback))
  }
  const ordered = [...units].sort(([keyA, a], [keyB, b]) => b - a || (keyA < keyB ? -1 : keyA > keyB ? 1 : 0))
  const shards = Array.from({ length: total }, () => ({ load: 0, keys: [] }))
  for (const [key, weight] of ordered) {
    let lightest = shards[0]
    for (const shard of shards) if (shard.load < lightest.load) lightest = shard
    lightest.load += weight
    lightest.keys.push(key)
  }
  return shards.map(shard => ({ load: shard.load, keys: shard.keys.sort() }))
}

function parseArgs(argv) {
  const args = {}
  for (let i = 0; i < argv.length; i += 2) {
    if (!argv[i].startsWith('--')) throw new Error(`Unexpected argument: ${argv[i]}`)
    args[argv[i].slice(2)] = argv[i + 1]
  }
  return args
}

function main() {
  const args = parseArgs(process.argv.slice(2))
  const total = Number(args.total)
  const index = Number(args.index)
  if (!Number.isInteger(index) || index < 1 || index > total) throw new Error(`Invalid shard index ${args.index} of ${args.total}`)
  if (!args.out) throw new Error('Missing --out <file>')
  const root = fileURLToPath(new URL('../', import.meta.url))
  const durations = JSON.parse(readFileSync(resolve(root, 'playwright-durations.json'), 'utf8'))
  const report = JSON.parse(execFileSync('pnpm', ['exec', 'playwright', 'test', '--list', '--reporter=json'],
    { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }))
  const tests = collectTests(report)
  const plan = planShards(tests, durations, total)
  const shard = plan[index - 1]
  writeFileSync(args.out, shard.keys.join('\n') + '\n')
  // Ask Playwright's own matcher what the list selects: a mismatch would
  // otherwise drop or duplicate tests while CI stays green.
  const expected = tests.filter(test => shard.keys.includes(testKey(test))).length
  const selected = collectTests(JSON.parse(execFileSync('pnpm',
    ['exec', 'playwright', 'test', '--list', '--reporter=json', '--test-list', resolve(args.out)],
    { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }))).length
  if (selected !== expected) throw new Error(`--test-list selects ${selected} tests, planned ${expected}`)
  const loads = plan.map(s => Math.round(s.load)).join(' ')
  console.log(`shard ${index}/${total}: ${selected} of ${tests.length} tests, ~${Math.round(shard.load)}s; planned loads (s): ${loads}`)
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main()
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
