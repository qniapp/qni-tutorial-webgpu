#!/usr/bin/env node
// Merge measured test durations from Playwright JSON reports into
// playwright-durations.json, which scripts/plan-shards.mjs uses to balance
// CI shards. Each CI test shard uploads its report as an artifact:
//
//   gh run download <run-id> -p 'playwright-durations-*' -D /tmp/durations
//   node scripts/update-playwright-durations.mjs /tmp/durations/*/report.json
//
// Measured entries replace old ones; entries for tests that no longer exist
// are dropped so the file tracks the current suite.
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { forEachTest, testKey } from './plan-shards.mjs'

export function collectDurations(report) {
  const durations = new Map()
  forEachTest(report, (test, result) => {
    const key = testKey(test)
    const seconds = (result.results ?? []).reduce((sum, run) => sum + (run.duration ?? 0), 0) / 1000
    // Tests sharing a full title path run together, so their costs add up.
    durations.set(key, (durations.get(key) ?? 0) + seconds)
  })
  return durations
}

function main() {
  const files = process.argv.slice(2)
  if (!files.length) throw new Error('Usage: node scripts/update-playwright-durations.mjs report.json...')
  const measured = new Map()
  for (const file of files) {
    for (const [key, seconds] of collectDurations(JSON.parse(readFileSync(file, 'utf8')))) measured.set(key, seconds)
  }
  const sorted = Object.fromEntries([...measured].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([key, seconds]) => [key, Math.round(seconds * 10) / 10]))
  const target = resolve(fileURLToPath(new URL('../', import.meta.url)), 'playwright-durations.json')
  writeFileSync(target, JSON.stringify(sorted, null, 2) + '\n')
  console.log(`wrote ${Object.keys(sorted).length} test durations to ${target}`)
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main()
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
