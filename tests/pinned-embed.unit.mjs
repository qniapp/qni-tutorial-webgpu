import { expect, test } from '@playwright/test'
import { createServer } from 'node:http'
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { PinnedEmbed } from '../scripts/fetch-qni-embed.mjs'
import { buildReleaseFixture, manifestBytes, manifestChecksum, releaseAssets } from './fixtures/embed-release.mjs'

class FixtureRelease {
  static async create() {
    const root = await mkdtemp(join(tmpdir(), 'pinned-embed-test-'))
    const sha = 'a'.repeat(40)
    const refFile = join(root, 'qni-embed.ref')
    await writeFile(refFile, `${sha}\n`)
    const { files, manifest } = buildReleaseFixture({ sourceCommit: sha })
    const fixture = { root, sha, refFile, files, manifest, checksum: true, missing: false, badChecksum: false, checksumStatus: 200, requests: [], attestations: [], logs: [], trustDirectories: [] }
    const server = createServer((request, response) => {
      fixture.requests.push(request.url)
      const prefix = `/embed-${sha}/`
      if (fixture.missing || !request.url.startsWith(prefix)) { response.writeHead(404).end(); return }
      const name = request.url.slice(prefix.length)
      if (name === 'manifest.json.sha256' && fixture.checksumStatus !== 200) { response.writeHead(fixture.checksumStatus).end(); return }
      const bytes = fixture.manifestBytes ?? manifestBytes(fixture.manifest)
      let data = files.get(name)
      if (name === 'manifest.json') data = bytes
      if (name === 'manifest.json.sha256' && fixture.checksum) data = fixture.badChecksum ? `${'0'.repeat(64)}  manifest.json\n` : manifestChecksum(bytes)
      if (data === undefined) { response.writeHead(404).end(); return }
      response.end(data)
    })
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
    fixture.options = {
      refFile,
      log: message => fixture.logs.push(message),
      outputDir: join(root, 'output'),
      baseUrl: `http://127.0.0.1:${server.address().port}`,
      verifyAttestation: async (filename, sha, trustedRoot) => {
        // Record at invocation so concurrent verification still exposes call order.
        const entry = { filename: filename.split(/[\\/]/).at(-1), sha, trustedRoot }
        fixture.attestations.push(entry)
        entry.bytes = await readFile(filename)
      },
      // Stand-in for `gh attestation trusted-root`; never touches the network.
      fetchTrustedRoot: async directory => {
        fixture.trustDirectories.push(directory)
        const file = join(directory, 'trusted_root.jsonl')
        await writeFile(file, '{"fixture":true}\n')
        return file
      },
    }
    fixture.close = async () => {
      await new Promise(resolve => server.close(resolve))
      await rm(root, { recursive: true, force: true })
    }
    return fixture
  }
}

for (const newline of [true, false]) {
  test(`verified release publishes all files, checksum ${newline ? 'with' : 'without'} final newline`, async () => {
    const fixture = await FixtureRelease.create()
    try {
      if (!newline) {
        fixture.checksum = false
        fixture.files.set('manifest.json.sha256', Buffer.from(`${PinnedEmbed.digest(manifestBytes(fixture.manifest))}  manifest.json`))
      }
      await PinnedEmbed.fetch(fixture.options)
      const expectedNames = ['manifest.json', 'manifest.json.sha256', ...releaseAssets.map(([name]) => name)]
      expect(fixture.attestations.map(({ filename }) => filename)).toEqual(expectedNames)
      expect(fixture.logs).toEqual([
        ...expectedNames.map(name => `pinned embed: attestation verified ${name}`),
        `pinned embed: installed embed-${fixture.sha} (${expectedNames.length} files)`,
      ])
      for (const { filename, bytes, sha } of fixture.attestations) {
        const expected = filename === 'manifest.json' ? manifestBytes(fixture.manifest)
          : filename === 'manifest.json.sha256' ? (fixture.files.get(filename) ?? manifestChecksum(manifestBytes(fixture.manifest)))
            : fixture.files.get(filename)
        expect(bytes).toEqual(expected)
        expect(sha).toBe(fixture.sha)
      }
      for (const [name, bytes] of fixture.files) expect(await readFile(join(fixture.options.outputDir, name))).toEqual(bytes)
      expect(await readFile(join(fixture.options.outputDir, 'manifest.json'))).toEqual(manifestBytes(fixture.manifest))
      if (newline) expect(await readFile(join(fixture.options.outputDir, 'manifest.json.sha256'))).toEqual(manifestChecksum(manifestBytes(fixture.manifest)))
      expect((await readdir(fixture.options.outputDir)).sort()).toEqual([...releaseAssets.map(([name]) => name), 'manifest.json', 'manifest.json.sha256'].sort())
      expect(fixture.requests.slice(0, 2)).toEqual([`/embed-${fixture.sha}/manifest.json.sha256`, `/embed-${fixture.sha}/manifest.json`])
      expect(fixture.requests.every(path => path.startsWith(`/embed-${fixture.sha}/`))).toBe(true)
      // A subsequent fetch also replaces a complete, already-published release.
      await PinnedEmbed.fetch(fixture.options)
    } finally { await fixture.close() }
  })
}

test('default release pin is independent of the bundled source pin', async () => {
  const fixture = await FixtureRelease.create()
  const cwd = process.cwd()
  try {
    await writeFile(join(fixture.root, 'qni-webgpu.ref'), `${'b'.repeat(40)}\n`)
    process.chdir(fixture.root)
    const { refFile, ...options } = fixture.options
    await PinnedEmbed.fetch(options)
    expect(fixture.requests.every(path => path.startsWith(`/embed-${fixture.sha}/`))).toBe(true)
    expect(fixture.attestations.every(({ sha }) => sha === fixture.sha)).toBe(true)
  } finally {
    process.chdir(cwd)
    await fixture.close()
  }
})

const failures = [
  ['manifest attestation', f => { f.manifestBytes = Buffer.from('{not JSON'); f.options.verifyAttestation = async filename => { if (filename.endsWith('manifest.json')) throw new Error('bad signature') } }, /attestation verification failed for manifest.json: verifier rejected artifact/],
  ['asset attestation', f => { f.options.verifyAttestation = async filename => { if (filename.endsWith('h-gate.js')) throw new Error('bad signature') } }, /attestation verification failed for h-gate.js: verifier rejected artifact/],
  ['manifest checksum mismatch', f => { f.badChecksum = true }, /manifest checksum mismatch/],
  ['untrusted invalid JSON', f => { f.badChecksum = true; f.manifestBytes = Buffer.from('{not JSON') }, /manifest checksum mismatch/],
  ['file sha mismatch', f => { f.manifest.files[0].sha256 = '0'.repeat(64) }, /sha256 mismatch/],
  ['size mismatch', f => { f.manifest.files[0].size++ }, /size mismatch/],
  ['wrong source_commit', f => { f.manifest.source_commit = 'b'.repeat(40) }, /source_commit/],
  ['missing release', f => { f.missing = true }, /404/],
  ['unsupported schema', f => { f.manifest.schema_version = 2 }, /schema_version/],
  ...[2, '1', 0, null].map(version => [`unsupported API ${JSON.stringify(version)}`, f => { f.manifest.embed_api_version = version }, /unsupported embed_api_version \(expected 1\)/]),
  ['extra asset', f => { f.manifest.files.push({ ...f.manifest.files[0], name: 'extra.js' }) }, /unexpected asset/],
  ['missing gate asset', f => { f.manifest.files = f.manifest.files.filter(file => file.name !== 'h-gate.js') }, /missing required asset h-gate.js/],
  ['wrong content_type', f => { f.manifest.files[0].content_type = 'application/javascript' }, /wrong content_type/],
  ['wrong asset order', f => { f.manifest.files.reverse() }, /asset order mismatch/],
  ...['node', 'pnpm'].map(tool => [`missing toolchain ${tool}`, f => { delete f.manifest.toolchain[tool] }, new RegExp(`missing toolchain ${tool}`)]),
  ...['../escape', '/absolute', 'dir/file', 'dir\\file', '%2e%2e', '..', 'C:drive'].map(name => [`unsafe name ${name}`, f => { f.manifest.files[0].name = name }, /unsafe/]),
  ['duplicate asset', f => { f.manifest.files.push(f.manifest.files[0]) }, /duplicate/],
  ['missing runtime', f => { f.manifest.files.shift() }, /missing required asset/],
  ['missing checksum', f => { f.checksum = false }, /404/],
  ...[
    'invalid',
    `${'A'.repeat(64)}  manifest.json\n`,
    `${'a'.repeat(64)} manifest.json\n`,
    `${'a'.repeat(64)} *manifest.json\n`,
    `${'a'.repeat(64)}  other.json\n`,
    `${'a'.repeat(64)}\n`,
    `${'a'.repeat(64)}  manifest.json\n\n`,
    `${'a'.repeat(64)}  manifest.json\r\n`,
    `${'a'.repeat(64)}  manifest.json \n`,
    `${'a'.repeat(64)}  manifest.json\n${'a'.repeat(64)}  manifest.json\n`,
  ].map((value, index) => [`malformed checksum ${index + 1}`, f => {
    f.checksum = false
    f.files.set('manifest.json.sha256', value)
  }, /malformed manifest checksum/]),
  ['checksum server error', f => { f.checksumStatus = 500 }, /500/],
]
for (const [name, mutate, error] of failures) {
  test(`refuses ${name} without publishing partial output`, async () => {
    const fixture = await FixtureRelease.create()
    try {
      mutate(fixture)
      await expect(PinnedEmbed.fetch(fixture.options)).rejects.toThrow(error)
      expect(fixture.logs.some(line => line.startsWith('pinned embed: installed '))).toBe(false)
      if (name === 'manifest attestation') expect(fixture.logs).toEqual([])
      if (name === 'asset attestation') {
        const failedIndex = releaseAssets.findIndex(([assetName]) => assetName === 'h-gate.js')
        expect(fixture.logs).toEqual([
          'manifest.json', 'manifest.json.sha256', ...releaseAssets.slice(0, failedIndex).map(([name]) => name),
        ].map(name => `pinned embed: attestation verified ${name}`))
      }
      if (name === 'missing checksum' || name.startsWith('malformed checksum') || name === 'checksum server error') {
        expect(fixture.requests).toEqual([`/embed-${fixture.sha}/manifest.json.sha256`])
      }
      if (name === 'manifest checksum mismatch') {
        expect(fixture.requests).toEqual([`/embed-${fixture.sha}/manifest.json.sha256`, `/embed-${fixture.sha}/manifest.json`])
      }
      expect((await readdir(fixture.root)).sort()).toEqual(['qni-embed.ref'])
    } finally { await fixture.close() }
  })
}

test('default attestation verifier pins repository, workflow, branch and source commit', async () => {
  const originalRunGh = PinnedEmbed.runGh
  try {
    const calls = []
    PinnedEmbed.runGh = async (...args) => { calls.push(args) }
    const sha = 'a'.repeat(40)
    await PinnedEmbed.verifyAttestation('manifest.json', sha)
    await PinnedEmbed.verifyAttestation('manifest.json', sha, '/trust/trusted_root.jsonl')
    const policy = [
      'attestation', 'verify', 'manifest.json', '-R', 'qniapp/qni-webgpu',
      '--signer-workflow', 'qniapp/qni-webgpu/.github/workflows/embed-release.yml',
      '--source-ref', 'refs/heads/master', '--source-digest', sha,
      '--limit', '1000',
    ]
    expect(calls).toEqual([
      ['gh', policy, { timeout: 60_000 }],
      ['gh', [...policy, '--custom-trusted-root', '/trust/trusted_root.jsonl'], { timeout: 60_000 }],
    ])
  } finally { PinnedEmbed.runGh = originalRunGh }
})

test('every verification uses one pre-fetched trusted root that is never published', async () => {
  const fixture = await FixtureRelease.create()
  try {
    await PinnedEmbed.fetch(fixture.options)
    expect(fixture.trustDirectories).toHaveLength(1)
    const trustedRoot = join(fixture.trustDirectories[0], 'trusted_root.jsonl')
    expect(fixture.attestations).toHaveLength(releaseAssets.length + 2)
    expect(fixture.attestations.every(entry => entry.trustedRoot === trustedRoot)).toBe(true)
    expect(await readdir(fixture.options.outputDir)).not.toContain('trusted_root.jsonl')
    // The temporary trust directory is removed once verification is done.
    await expect(readdir(fixture.trustDirectories[0])).rejects.toThrow(/ENOENT/)
  } finally { await fixture.close() }
})

test('a trusted root failure stops before any verification and publishes nothing', async () => {
  const fixture = await FixtureRelease.create()
  try {
    fixture.options.fetchTrustedRoot = async () => { throw new Error('Pinned embed: could not fetch the Sigstore trusted root: gh error (1)') }
    await expect(PinnedEmbed.fetch(fixture.options)).rejects.toThrow(/could not fetch the Sigstore trusted root/)
    expect(fixture.attestations).toEqual([])
    expect(fixture.logs).toEqual([])
    expect((await readdir(fixture.root)).sort()).toEqual(['qni-embed.ref'])
  } finally { await fixture.close() }
})

test('default trusted root fetch runs gh once, writes its output and reports failures', async () => {
  const originalRunGh = PinnedEmbed.runGh
  const directory = await mkdtemp(join(tmpdir(), 'trusted-root-test-'))
  try {
    const calls = []
    PinnedEmbed.runGh = async (...args) => { calls.push(args); return { stdout: '{"mediaType":"trusted-root"}\n' } }
    const file = await PinnedEmbed.fetchTrustedRoot(directory)
    expect(file).toBe(join(directory, 'trusted_root.jsonl'))
    expect(await readFile(file, 'utf8')).toBe('{"mediaType":"trusted-root"}\n')
    expect(calls).toEqual([['gh', ['attestation', 'trusted-root'], { timeout: 60_000, maxBuffer: 16 * 1024 * 1024 }]])
    PinnedEmbed.runGh = async () => ({ stdout: '  \n' })
    await expect(PinnedEmbed.fetchTrustedRoot(directory)).rejects.toThrow(/empty Sigstore trusted root/)
    for (const [failure, message] of [[Object.assign(new Error('missing'), { code: 'ENOENT' }), /gh is missing/], [Object.assign(new Error('exit 1'), { code: 1 }), /gh error \(1\)/]]) {
      PinnedEmbed.runGh = async () => { throw failure }
      await expect(PinnedEmbed.fetchTrustedRoot(directory)).rejects.toThrow(message)
    }
  } finally {
    PinnedEmbed.runGh = originalRunGh
    await rm(directory, { recursive: true, force: true })
  }
})

// Model the external CLI's bounded lookup and certificate-policy selection,
// not cryptographic trust. Real signed release verification is a separate gate.
for (const [name, position, claims, accepted] of [
  ['pinned provenance beyond default 30', 90, {}, true],
  ['pinned provenance at the finite bound', 1000, {}, true],
  ['wrong source', 90, { source: 'b'.repeat(40) }, false],
  ['missing source', 90, { source: undefined }, false],
  ['wrong repository', 90, { repository: 'other/repo' }, false],
  ['wrong workflow', 90, { workflow: 'qniapp/qni-webgpu/.github/workflows/other.yml' }, false],
  ['wrong ref', 90, { ref: 'refs/heads/other' }, false],
  ['wrong subject bytes', 90, { digest: '0'.repeat(64) }, false],
  ['lookup exhausted before pinned provenance', 1001, {}, false],
]) {
  test(`bounded strict attestation lookup ${accepted ? 'finds' : 'rejects'} ${name}`, async () => {
    const fixture = await FixtureRelease.create()
    const originalRunGh = PinnedEmbed.runGh
    const calls = []
    try {
      PinnedEmbed.runGh = async (command, args) => {
        calls.push(args)
        expect(command).toBe('gh')
        expect(args.slice(0, 2)).toEqual(['attestation', 'verify'])
        const policy = new Map()
        for (let i = 3; i < args.length; i += 2) policy.set(args[i], args[i + 1])
        // All identity constraints are mandatory even when more records are fetched.
        expect(policy.get('-R')).toBe('qniapp/qni-webgpu')
        expect(policy.get('--signer-workflow')).toBe('qniapp/qni-webgpu/.github/workflows/embed-release.yml')
        expect(policy.get('--source-ref')).toBe('refs/heads/master')
        expect(policy.get('--source-digest')).toBe(fixture.sha)
        const limit = Number(policy.get('--limit') ?? 30)
        expect(limit).toBeGreaterThan(0)
        expect(limit).toBeLessThanOrEqual(1000)
        const expected = {
          repository: 'qniapp/qni-webgpu', workflow: 'qniapp/qni-webgpu/.github/workflows/embed-release.yml',
          ref: 'refs/heads/master', source: fixture.sha,
          digest: PinnedEmbed.digest(await readFile(args[2])),
        }
        const records = Array.from({ length: position }, () => ({ ...expected, source: 'b'.repeat(40) }))
        records[position - 1] = { ...expected, ...claims }
        if (!records.slice(0, limit).some(record => Object.entries(expected).every(([key, value]) => record[key] === value))) {
          throw Object.assign(new Error('no matching provenance within lookup limit'), { code: 1 })
        }
      }
      fixture.options.verifyAttestation = (filename, sha) => PinnedEmbed.verifyAttestation(filename, sha)
      if (accepted) {
        await PinnedEmbed.fetch(fixture.options)
        expect(calls).toHaveLength(releaseAssets.length + 2)
        for (const [file, bytes] of fixture.files) expect(await readFile(join(fixture.options.outputDir, file))).toEqual(bytes)
      } else {
        await expect(PinnedEmbed.fetch(fixture.options)).rejects.toThrow(/attestation verification failed for manifest.json: gh error \(1\)/)
        expect(calls).toHaveLength(1) // No retries or fallback acceptance.
        expect(await readdir(fixture.root)).toEqual(['qni-embed.ref'])
      }
    } finally {
      PinnedEmbed.runGh = originalRunGh
      await fixture.close()
    }
  })
}

test('default attestation verifier reports missing gh and gh errors', async () => {
  const originalRunGh = PinnedEmbed.runGh
  for (const failure of [Object.assign(new Error('gh missing'), { code: 'ENOENT' }), Object.assign(new Error('gh exited with status 1'), { code: 1 })]) {
    const fixture = await FixtureRelease.create()
    try {
      PinnedEmbed.runGh = async () => { throw failure }
      fixture.options.verifyAttestation = (filename, sha) => PinnedEmbed.verifyAttestation(filename, sha)
      await expect(PinnedEmbed.fetch(fixture.options)).rejects.toThrow(/attestation verification failed for manifest.json: (gh is missing|gh error)/)
      expect((await readdir(fixture.root)).sort()).toEqual(['qni-embed.ref'])
    } finally {
      PinnedEmbed.runGh = originalRunGh
      await fixture.close()
    }
  }
})

test('failed verification leaves previously published output untouched', async () => {
  const fixture = await FixtureRelease.create()
  try {
    await PinnedEmbed.fetch(fixture.options)
    fixture.manifest.files.at(-1).sha256 = '0'.repeat(64)
    await expect(PinnedEmbed.fetch(fixture.options)).rejects.toThrow(/sha256 mismatch/)
    for (const [name, bytes] of fixture.files) expect(await readFile(join(fixture.options.outputDir, name))).toEqual(bytes)
    expect((await readdir(fixture.root)).sort()).toEqual(['output', 'qni-embed.ref'])
  } finally { await fixture.close() }
})
