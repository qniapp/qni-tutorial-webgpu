import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const dict = JSON.parse(readFileSync(join(root, 'src/i18n/diagrams.json'), 'utf8'))

const SANS = "system-ui, -apple-system, 'Hiragino Sans', 'Noto Sans CJK JP', 'Noto Sans CJK SC', 'Yu Gothic', sans-serif"
const MONO = "ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace"

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function wrapSvg(height, gridHeight, body, extraDefs = '') {
  return `<svg width="500" height="${height}" viewBox="0 0 500 ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="dot-grid" width="10" height="10" patternUnits="userSpaceOnUse">
      <rect width="1" height="1" fill="#DAD8CE" />
    </pattern>
    <marker id="arrow-blue" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M1 1L7 4L1 7Z" fill="#205EA6" />
    </marker>
    <marker id="arrow-teal" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M1 1L7 4L1 7Z" fill="#24837B" />
    </marker>
    <marker id="arrow-muted" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M1 1L7 4L1 7Z" fill="#878580" />
    </marker>
${extraDefs}  </defs>
  <rect width="500" height="${height}" fill="#FFFCF0" />
  <rect x="40" y="16" width="420" height="${gridHeight}" fill="url(#dot-grid)" />
${body}
</svg>
`
}

// Reusable minimal geometric icons
function starPath(cx, cy, r = 9) {
  const pts = []
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const rad = i % 2 === 0 ? r : r * 0.44
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`)
  }
  return `<polygon points="${pts.join(' ')}" fill="none" stroke="#100F0F" stroke-width="1.2" stroke-linejoin="round" />`
}

function cardIcon(kind, cx, cy) {
  switch (kind) {
    case 'umbrella':
      return `<path d="M${cx - 8} ${cy}A8 8 0 0 1 ${cx + 8} ${cy}Z M${cx} ${cy}V${cy + 7}A2 2 0 0 1 ${cx - 3} ${cy + 7}" stroke="#100F0F" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" />`
    case 'cat':
      return `<path d="M${cx - 6} ${cy - 2}L${cx - 7} ${cy - 7}L${cx - 2} ${cy - 5}H${cx + 2}L${cx + 7} ${cy - 7}L${cx + 6} ${cy - 2}A7 6 0 1 1 ${cx - 6} ${cy - 2}Z" stroke="#100F0F" stroke-width="1.1" stroke-linejoin="round" /><circle cx="${cx - 2.5}" cy="${cy}" r="0.9" fill="#100F0F" /><circle cx="${cx + 2.5}" cy="${cy}" r="0.9" fill="#100F0F" />`
    case 'moon':
      return `<path d="M${cx + 3} ${cy - 7}A7 7 0 1 0 ${cx + 5} ${cy + 5}A5.2 5.2 0 1 1 ${cx + 3} ${cy - 7}Z" stroke="#100F0F" stroke-width="1.15" stroke-linejoin="round" />`
    case 'balloon':
      return `<ellipse cx="${cx}" cy="${cy - 2}" rx="5.5" ry="7" stroke="#100F0F" stroke-width="1.15" /><path d="M${cx} ${cy + 5}C${cx + 2} ${cy + 8} ${cx - 2} ${cy + 9} ${cx} ${cy + 11}" stroke="#100F0F" stroke-width="1.1" stroke-linecap="round" />`
    case 'car':
      return `<path d="M${cx - 8} ${cy + 3}V${cy}L${cx - 5} ${cy - 4}H${cx + 4}L${cx + 8} ${cy}V${cy + 3}Z" stroke="#100F0F" stroke-width="1.15" stroke-linejoin="round" /><circle cx="${cx - 4.5}" cy="${cy + 3.5}" r="2" fill="#FFFCF0" stroke="#100F0F" stroke-width="1.1" /><circle cx="${cx + 4.5}" cy="${cy + 3.5}" r="2" fill="#FFFCF0" stroke="#100F0F" stroke-width="1.1" />`
    case 'flower':
      return `<circle cx="${cx}" cy="${cy}" r="2.2" stroke="#100F0F" stroke-width="1.1" /><circle cx="${cx}" cy="${cy - 4.5}" r="2.5" stroke="#100F0F" stroke-width="1.05" /><circle cx="${cx + 4.3}" cy="${cy - 1.4}" r="2.5" stroke="#100F0F" stroke-width="1.05" /><circle cx="${cx + 2.7}" cy="${cy + 3.6}" r="2.5" stroke="#100F0F" stroke-width="1.05" /><circle cx="${cx - 2.7}" cy="${cy + 3.6}" r="2.5" stroke="#100F0F" stroke-width="1.05" /><circle cx="${cx - 4.3}" cy="${cy - 1.4}" r="2.5" stroke="#100F0F" stroke-width="1.05" />`
    case 'fish':
      return `<path d="M${cx - 7} ${cy}C${cx - 3} ${cy - 6} ${cx + 4} ${cy - 5} ${cx + 8} ${cy}C${cx + 4} ${cy + 5} ${cx - 3} ${cy + 6} ${cx - 7} ${cy}ZM${cx + 6} ${cy}L${cx + 9} ${cy - 4}V${cy + 4}Z" stroke="#100F0F" stroke-width="1.1" stroke-linejoin="round" /><circle cx="${cx - 3.5}" cy="${cy - 1}" r="1" fill="#100F0F" />`
    case 'key':
      return `<circle cx="${cx + 3}" cy="${cy - 3}" r="4" stroke="#100F0F" stroke-width="1.15" /><path d="M${cx} ${cy}L${cx - 6} ${cy + 6}M${cx - 4} ${cy + 4}L${cx - 2} ${cy + 6}M${cx - 6} ${cy + 6}L${cx - 4} ${cy + 8}" stroke="#100F0F" stroke-width="1.15" stroke-linecap="round" />`
    case 'gift':
      return `<rect x="${cx - 6.5}" y="${cy - 3}" width="13" height="10" rx="1" stroke="#100F0F" stroke-width="1.15" /><path d="M${cx - 6.5} ${cy + 1}H${cx + 6.5}M${cx} ${cy - 3}V${cy + 7}M${cx} ${cy - 3}C${cx - 4} ${cy - 7} ${cx - 6} ${cy - 3} ${cx} ${cy - 3}C${cx + 4} ${cy - 7} ${cx + 6} ${cy - 3} ${cx} ${cy - 3}" stroke="#100F0F" stroke-width="1.1" />`
    case 'star':
      return starPath(cx, cy, 8)
    default:
      return ''
  }
}

function cpuIcon(cx, cy) {
  const pins = [-12, -4, 4, 12]
  return `  <g transform="translate(${cx}, ${cy})">
    ${pins.map(p => `<line x1="${p}" y1="-26" x2="${p}" y2="-18" stroke="#205EA6" stroke-width="1.6" stroke-linecap="round" />
    <line x1="${p}" y1="18" x2="${p}" y2="26" stroke="#205EA6" stroke-width="1.6" stroke-linecap="round" />
    <line x1="-26" y1="${p}" x2="-18" y2="${p}" stroke="#205EA6" stroke-width="1.6" stroke-linecap="round" />
    <line x1="18" y1="${p}" x2="26" y2="${p}" stroke="#205EA6" stroke-width="1.6" stroke-linecap="round" />`).join('\n    ')}
    <rect x="-18" y="-18" width="36" height="36" rx="2" fill="#B6D3E6" stroke="#205EA6" stroke-width="1.8" />
    <rect x="-9" y="-9" width="18" height="18" rx="1.5" fill="#E1EAEF" stroke="#205EA6" stroke-width="1.3" />
  </g>`
}

function qpuIcon(cx, cy, scale = 1) {
  return `  <g transform="translate(${cx}, ${cy}) scale(${scale})">
    <circle cx="0" cy="-6" r="19" fill="#E1EAEF" stroke="#205EA6" stroke-width="1.4" />
    <ellipse cx="0" cy="-6" rx="19" ry="6" stroke="#205EA6" stroke-width="1" stroke-dasharray="3 2.5" />
    <circle cx="0" cy="-6" r="2.2" fill="#205EA6" />
    <line x1="0" y1="-6" x2="12" y2="-23" stroke="#205EA6" stroke-width="1.8" marker-end="url(#arrow-blue)" />
    <rect x="-24" y="17" width="48" height="8" rx="1.5" fill="#B6D3E6" stroke="#205EA6" stroke-width="1.5" />
    ${[-16, -8, 0, 8, 16].map(p => `<line x1="${p}" y1="25" x2="${p}" y2="30" stroke="#205EA6" stroke-width="1.5" stroke-linecap="round" />`).join('\n    ')}
  </g>`
}

function gpuIcon(cx, cy) {
  const cells = []
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 6; c++) {
      cells.push(`<rect x="${-20 + c * 6.5}" y="${-12 + r * 5.2}" width="4.5" height="3.5" rx="0.6" fill="#B6D3E6" stroke="#205EA6" stroke-width="0.9" />`)
    }
  }
  return `  <g transform="translate(${cx}, ${cy})">
    <line x1="-26" y1="-15" x2="-26" y2="14" stroke="#205EA6" stroke-width="1.8" stroke-linecap="round" />
    <rect x="-23" y="-15" width="52" height="29" rx="2" fill="#E1EAEF" stroke="#205EA6" stroke-width="1.6" />
    ${cells.join('\n    ')}
    <circle cx="23" cy="-5" r="3" fill="#FFFCF0" stroke="#205EA6" stroke-width="1.1" />
    <circle cx="23" cy="5" r="3" fill="#FFFCF0" stroke="#205EA6" stroke-width="1.1" />
    <rect x="-16" y="14" width="28" height="5" rx="1" fill="#B6D3E6" stroke="#205EA6" stroke-width="1.3" />
  </g>`
}

function vectorBracket(x, y, w, h) {
  const t = 7
  return `  <path d="M${x + t} ${y}H${x}V${y + h}H${x + t} M${x + w - t} ${y}H${x + w}V${y + h}H${x + w - t}" stroke="#878580" stroke-width="1.8" />`
}

// 1. search_linear
function genSearchLinear(t) {
  const icons = ['umbrella', 'cat', 'moon', 'balloon', 'car', 'flower', 'fish']
  const rightIcons = ['key', 'gift', 'star']
  const leftCards = icons.map((ic, i) => {
    const x = 60 + i * 32
    return `  <rect x="${x}" y="128" width="26" height="36" rx="3" fill="#FFFCF0" stroke="#205EA6" stroke-width="1.2" />
  ${cardIcon(ic, x + 13, 146)}`
  }).join('\n')
  const rightCards = rightIcons.map((ic, i) => {
    const x = 346 + i * 32
    const isStar = ic === 'star'
    return `  <rect x="${x}" y="128" width="26" height="36" rx="3" fill="${isStar ? '#DDE7EC' : '#FFFCF0'}" stroke="#205EA6" stroke-width="${isStar ? '2' : '1.2'}" />
  ${cardIcon(ic, x + 13, 146)}`
  }).join('\n')

  return wrapSvg(334, 294, `
  <text x="60" y="50" fill="#205EA6" font-family="${SANS}" font-size="16" font-weight="500">${esc(t.target)}</text>
  <rect x="208" y="24" width="26" height="36" rx="3" fill="#B6D3E6" stroke="#205EA6" stroke-width="1.8" />
  ${starPath(221, 42, 8)}

  <text x="60" y="104" fill="#205EA6" font-family="${SANS}" font-size="14" font-weight="500">${esc(t.step)}</text>
  <line x1="60" y1="118" x2="434" y2="118" stroke="#205EA6" stroke-width="1.2" marker-end="url(#arrow-blue)" />

${leftCards}
  <circle cx="305" cy="148" r="1.8" fill="#205EA6" />
  <circle cx="313" cy="148" r="1.8" fill="#205EA6" />
  <circle cx="321" cy="148" r="1.8" fill="#205EA6" />
${rightCards}

  <text x="60" y="188" fill="#205EA6" font-family="${SANS}" font-size="14" font-weight="500">${esc(t.first)}</text>
  <text x="436" y="188" text-anchor="end" fill="#205EA6" font-family="${SANS}" font-size="14" font-weight="500">${esc(t.last)}</text>

  <path d="M60 210V217H436V210" stroke="#205EA6" stroke-width="1.1" />
  <text x="248" y="243" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="14.5" font-weight="500">${esc(t.worst)}</text>

  <text x="250" y="302" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="17" font-weight="700">${esc(t.title)}</text>`)
}

// 2. search_quantum
function genSearchQuantum(t) {
  const backCards = [0, 1, 2, 3, 4, 5].map(i => {
    const x = 128 - i * 5
    const y = 144 + i * 3
    return `  <rect x="${x}" y="${y}" width="52" height="72" rx="4" fill="#FFFCF0" stroke="#205EA6" stroke-width="1.2" />`
  }).join('\n')
  const frontCards = [0, 1, 2, 3, 4, 5].map(i => {
    const x = 94 - i * 6
    const y = 166 + i * 4
    return `  <rect x="${x}" y="${y}" width="52" height="72" rx="4" fill="#FFFCF0" stroke="#205EA6" stroke-width="1.2" />`
  }).join('\n')

  return wrapSvg(334, 294, `
  <text x="60" y="50" fill="#205EA6" font-family="${SANS}" font-size="16" font-weight="500">${esc(t.target)}</text>
  <rect x="208" y="24" width="26" height="36" rx="3" fill="#B6D3E6" stroke="#205EA6" stroke-width="1.8" />
  ${starPath(221, 42, 8)}

${backCards}
  <rect x="96" y="114" width="52" height="72" rx="4" fill="#B6D3E6" stroke="#205EA6" stroke-width="1.8" />
  ${starPath(122, 138, 12)}
  <line x1="87" y1="142" x2="87" y2="117" stroke="#205EA6" stroke-width="1.2" marker-end="url(#arrow-blue)" />
  <line x1="157" y1="142" x2="157" y2="117" stroke="#205EA6" stroke-width="1.2" marker-end="url(#arrow-blue)" />
${frontCards}
  ${cardIcon('umbrella', 88, 222)}

  <text x="174" y="136" fill="#100F0F" font-family="${SANS}" font-size="14.5" font-weight="500">${esc(t.pops)}</text>
  <line x1="184" y1="220" x2="198" y2="220" stroke="#205EA6" stroke-width="1.2" />
  <text x="205" y="225" fill="#205EA6" font-family="${SANS}" font-size="15" font-weight="500">${esc(t.deck)}</text>

  <text x="250" y="302" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="17" font-weight="700">${esc(t.title)}</text>`)
}

// 3. public_key_crypto
function genPublicKeyCrypto(t) {
  return wrapSvg(334, 294, `
  <text x="60" y="42" fill="#205EA6" font-family="${SANS}" font-size="15" font-weight="500">${esc(t.topLabel)}</text>
  <rect x="60" y="51" width="380" height="123" rx="2" fill="#DDE7EC" stroke="#205EA6" stroke-width="1.4" />
  <text x="250" y="74" text-anchor="middle" fill="#100F0F" font-family="${MONO}" font-size="11.2">25195908475657893494027183240048398571429282126204</text>
  <text x="250" y="92" text-anchor="middle" fill="#100F0F" font-family="${MONO}" font-size="11.2">03202777713783604366202070759555626401852588078440</text>
  <text x="250" y="110" text-anchor="middle" fill="#100F0F" font-family="${MONO}" font-size="11.2">69182906412495150821892985591491761845028084891200</text>
  <text x="250" y="126" text-anchor="middle" fill="#100F0F" font-family="${MONO}" font-size="11.2">...</text>
  <text x="250" y="144" text-anchor="middle" fill="#100F0F" font-family="${MONO}" font-size="11.2">24679629263863563732899121548314381678998850404453</text>
  <text x="250" y="162" text-anchor="middle" fill="#100F0F" font-family="${MONO}" font-size="11.2">64023527381951378636564391212010397122822120720357</text>

  <line x1="250" y1="174" x2="152" y2="216" stroke="#205EA6" stroke-width="1.3" />
  <line x1="250" y1="174" x2="348" y2="216" stroke="#205EA6" stroke-width="1.3" />
  <line x1="330" y1="196" x2="303" y2="196" stroke="#205EA6" stroke-width="1.3" marker-end="url(#arrow-blue)" />
  <text x="336" y="201" fill="#205EA6" font-family="${SANS}" font-size="14.5" font-weight="500">${esc(t.factoring)}</text>

  <rect x="90" y="216" width="120" height="40" rx="2" fill="#B6D3E6" stroke="#205EA6" stroke-width="1.4" />
  <text x="150" y="242" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="18" font-weight="600">?</text>
  <text x="250" y="242" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="17" font-weight="500">×</text>
  <rect x="290" y="216" width="120" height="40" rx="2" fill="#B6D3E6" stroke="#205EA6" stroke-width="1.4" />
  <text x="350" y="242" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="18" font-weight="600">?</text>

  <text x="250" y="302" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="16" font-weight="700">${esc(t.title)}</text>`)
}

// 4. factoring_time
function genFactoringTime(t) {
  return wrapSvg(334, 294, `
  <rect x="330" y="48" width="110" height="190" fill="#DDE7EC" />
  <line x1="50" y1="238" x2="50" y2="28" stroke="#205EA6" stroke-width="1.5" marker-end="url(#arrow-blue)" />
  <line x1="50" y1="238" x2="452" y2="238" stroke="#205EA6" stroke-width="1.5" marker-end="url(#arrow-blue)" />

  <text x="60" y="42" fill="#205EA6" font-family="${SANS}" font-size="14.5" font-weight="500">${esc(t.yAxis)}</text>
  <text x="60" y="88" fill="#205EA6" font-family="${SANS}" font-size="14" font-weight="500">${esc(t.classical1)}</text>
  <text x="60" y="108" fill="#205EA6" font-family="${SANS}" font-size="14" font-weight="500">${esc(t.classical2)}</text>

  <path d="M50 238C155 236 218 228 256 38" stroke="#205EA6" stroke-width="2" marker-end="url(#arrow-blue)" />
  <text x="268" y="44" fill="#205EA6" font-family="${SANS}" font-size="14" font-weight="500">${esc(t.impossible)}</text>

  <path d="M50 238C210 234 340 220 440 183" stroke="#205EA6" stroke-width="2" />
  <text x="440" y="168" text-anchor="end" fill="#205EA6" font-family="${SANS}" font-size="14" font-weight="500">${esc(t.quantum)}</text>

  <text x="252" y="261" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="14" font-weight="500">${esc(t.xAxis)}</text>
  <text x="385" y="261" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="14" font-weight="500">${esc(t.hundreds)}</text>

  <text x="250" y="302" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="16.5" font-weight="700">${esc(t.title)}</text>`)
}

// 5. qpu_cpu_roles
function genQpuCpuRoles(t) {
  return wrapSvg(320, 286, `
${cpuIcon(96, 98)}
  <text x="96" y="166" text-anchor="middle" fill="#100F0F" font-family="${MONO}" font-size="16" font-weight="600">CPU</text>
  <text x="96" y="188" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="12.5" font-weight="500">${esc(t.cpuRole)}</text>

${qpuIcon(396, 98)}
  <text x="396" y="166" text-anchor="middle" fill="#100F0F" font-family="${MONO}" font-size="16" font-weight="600">QPU</text>
  <text x="396" y="188" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="12.5" font-weight="500">${esc(t.qpuRole)}</text>

  <!-- Mini circuit box -->
  <rect x="172" y="48" width="52" height="28" rx="2" fill="#EBF3F9" stroke="#205EA6" stroke-width="1.3" />
  <line x1="177" y1="57" x2="219" y2="57" stroke="#205EA6" stroke-width="1.1" />
  <line x1="177" y1="67" x2="219" y2="67" stroke="#205EA6" stroke-width="1.1" />
  <rect x="184" y="53" width="8" height="8" rx="1" fill="#B6D3E6" stroke="#205EA6" stroke-width="1.1" />
  <line x1="206" y1="57" x2="206" y2="71" stroke="#205EA6" stroke-width="1.1" />
  <circle cx="206" cy="57" r="2" fill="#205EA6" />
  <circle cx="206" cy="67" r="4" fill="#FFFCF0" stroke="#205EA6" stroke-width="1.1" />
  <line x1="202" y1="67" x2="210" y2="67" stroke="#205EA6" stroke-width="1.1" />

  <text x="232" y="67" fill="#205EA6" font-family="${SANS}" font-size="13" font-weight="500">${esc(t.program)}</text>
  <line x1="156" y1="84" x2="342" y2="84" stroke="#205EA6" stroke-width="1.5" marker-end="url(#arrow-blue)" />

  <line x1="344" y1="132" x2="158" y2="132" stroke="#205EA6" stroke-width="1.5" marker-end="url(#arrow-blue)" />
  <text x="250" y="158" text-anchor="middle" font-size="13.5">
    <tspan fill="#100F0F" font-family="${MONO}" font-weight="600">0110</tspan>
    <tspan fill="#205EA6" font-family="${SANS}" font-weight="500">  ${esc(t.result)}</tspan>
  </text>

  <path d="M164 196V205H336V196 M250 205V212" stroke="#92BFDB" stroke-width="1.5" />
  <text x="250" y="229" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="13" font-weight="500">${esc(t.repeat)}</text>

  <text x="250" y="286" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="16.5" font-weight="700">${esc(t.title)}</text>`)
}

// 6. qpu_gpu_vs_qpu
function genQpuGpuVsQpu(t) {
  const plusBoxes = [78, 110, 142, 174, 206].map(x => `  <line x1="${x}" y1="192" x2="${x}" y2="214" stroke="#205EA6" stroke-width="1.3" marker-end="url(#arrow-blue)" />
  <rect x="${x - 11}" y="216" width="22" height="22" rx="2" fill="#B6D3E6" stroke="#205EA6" stroke-width="1.3" />
  <text x="${x}" y="232" text-anchor="middle" fill="#205EA6" font-family="${MONO}" font-size="14" font-weight="700">+</text>`).join('\n')

  const miniBlochs = [
    { cx: 294, dx: 0, dy: -11 },
    { cx: 358, dx: 10, dy: -6 },
    { cx: 422, dx: 10, dy: 7 },
  ].map(b => `  <circle cx="${b.cx}" cy="224" r="16" fill="#E1EAEF" stroke="#205EA6" stroke-width="1.2" />
  <ellipse cx="${b.cx}" cy="224" rx="16" ry="5" stroke="#205EA6" stroke-width="0.9" stroke-dasharray="2.5 2" />
  <circle cx="${b.cx}" cy="224" r="1.8" fill="#205EA6" />
  <line x1="${b.cx}" y1="224" x2="${b.cx + b.dx}" y2="${224 + b.dy}" stroke="#205EA6" stroke-width="1.6" marker-end="url(#arrow-blue)" />`).join('\n')

  return wrapSvg(480, 354, `
${cpuIcon(232, 58)}
  <text x="272" y="63" fill="#100F0F" font-family="${MONO}" font-size="15.5" font-weight="600">CPU</text>

  <line x1="194" y1="78" x2="136" y2="116" stroke="#205EA6" stroke-width="1.5" marker-end="url(#arrow-blue)" />
  <line x1="306" y1="78" x2="364" y2="116" stroke="#205EA6" stroke-width="1.5" marker-end="url(#arrow-blue)" />
  <text x="250" y="118" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="13" font-weight="500">${esc(t.delegate)}</text>

  <text x="118" y="158" text-anchor="middle" fill="#100F0F" font-family="${MONO}" font-size="15" font-weight="600">GPU</text>
${gpuIcon(168, 158)}
  <line x1="78" y1="192" x2="206" y2="192" stroke="#205EA6" stroke-width="1.3" />
${plusBoxes}
  <text x="142" y="266" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="13" font-weight="500">${esc(t.gpuDesc)}</text>

${qpuIcon(346, 158, 0.95)}
  <text x="386" y="158" fill="#100F0F" font-family="${MONO}" font-size="15" font-weight="600">QPU</text>
${miniBlochs}
  <line x1="316" y1="224" x2="336" y2="224" stroke="#205EA6" stroke-width="1.3" marker-end="url(#arrow-blue)" />
  <line x1="380" y1="224" x2="400" y2="224" stroke="#205EA6" stroke-width="1.3" marker-end="url(#arrow-blue)" />
  <text x="358" y="266" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="13" font-weight="500">${esc(t.qpuDesc)}</text>

  <rect x="64" y="290" width="164" height="72" rx="6" fill="#F2F0E5" stroke="#DAD8CE" stroke-width="1.3" />
  <text x="146" y="317" text-anchor="middle" fill="#6F6E69" font-family="${SANS}" font-size="11.5" font-weight="500">${esc(t.devEnv)}</text>
  <text x="146" y="342" text-anchor="middle" fill="#100F0F" font-family="${MONO}" font-size="13.5" font-weight="600">CUDA / OpenACC</text>

  <rect x="272" y="290" width="164" height="72" rx="6" fill="#F2F0E5" stroke="#DAD8CE" stroke-width="1.3" />
  <text x="354" y="317" text-anchor="middle" fill="#6F6E69" font-family="${SANS}" font-size="11.5" font-weight="500">${esc(t.devEnv)}</text>
  <text x="354" y="342" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="13.5" font-weight="600">${esc(t.qpuEnv)}</text>

  <line x1="52" y1="390" x2="448" y2="390" stroke="#92BFDB" stroke-width="1.2" stroke-dasharray="2 4" />
  <text x="250" y="432" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="16.5" font-weight="700">${esc(t.title)}</text>`)
}

// 7. qpu_matrix_and_state
function genMatrixAndState(t) {
  const ones = [[0, 1], [1, 0], [2, 3], [3, 2], [4, 5], [5, 4], [6, 7], [7, 6]]
  const oneSet = new Set(ones.map(([r, c]) => `${r},${c}`))
  const cells = []
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const x = 60 + c * 14
      const y = 120 + r * 14
      const isOne = oneSet.has(`${r},${c}`)
      cells.push(`  <rect x="${x}" y="${y}" width="14" height="14" fill="${isOne ? '#E1EAEF' : '#FFFCF0'}" stroke="#DAD8CE" stroke-width="0.6" />
  <text x="${x + 7}" y="${y + 10.5}" text-anchor="middle" fill="${isOne ? '#205EA6' : '#878580'}" font-family="${MONO}" font-size="9.5" font-weight="${isOne ? '700' : '400'}">${isOne ? '1' : '0'}</text>`)
    }
  }
  const bits = ['000', '001', '010', '011', '100', '101', '110', '111']
  const leftVals = ['0.5', '0', '0', '0.707', '0', '0', '0.5', '0']
  const rightVals = ['0', '0.5', '0.707', '0', '0', '0', '0', '0.5']
  const leftRows = bits.map((b, i) => {
    const y = 94 + i * 24
    const v = leftVals[i]
    const hi = v !== '0'
    return `  <text x="232" y="${y}" text-anchor="end" fill="#6F6E69" font-family="${MONO}" font-size="11.5">${b}</text>
  ${hi ? `<rect x="247" y="${y - 14}" width="44" height="19" rx="3" fill="#E1EAEF" />` : ''}
  <text x="269" y="${y}" text-anchor="middle" fill="${hi ? '#205EA6' : '#6F6E69'}" font-family="${MONO}" font-size="12.5" font-weight="${hi ? '700' : '400'}">${v}</text>`
  }).join('\n')
  const rightRows = bits.map((_, i) => {
    const y = 94 + i * 24
    const v = rightVals[i]
    const hi = v !== '0'
    return `  ${hi ? `<rect x="383" y="${y - 14}" width="44" height="19" rx="3" fill="#E1EEEA" />` : ''}
  <text x="405" y="${y}" text-anchor="middle" fill="${hi ? '#24837B' : '#6F6E69'}" font-family="${MONO}" font-size="12.5" font-weight="${hi ? '700' : '400'}">${v}</text>`
  }).join('\n')

  return wrapSvg(382, 294, `
  <text x="116" y="48" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="13.5" font-weight="700">${esc(t.op)}</text>
  <text x="116" y="72" text-anchor="middle" fill="#6F6E69" font-family="${SANS}" font-size="12">${esc(t.matrixSize)}</text>
  <text x="252" y="40" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="13.5" font-weight="700">${esc(t.state1)}</text>
  <text x="252" y="59" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="13.5" font-weight="700">${esc(t.state2)}</text>
  <text x="405" y="52" text-anchor="middle" fill="#24837B" font-family="${SANS}" font-size="13.5" font-weight="700">${esc(t.updated)}</text>

${vectorBracket(52, 118, 128, 116)}
${cells.join('\n')}
  <rect x="60" y="120" width="112" height="112" stroke="#205EA6" stroke-width="1.3" />
  <text x="192" y="182" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="16" font-weight="600">×</text>

${vectorBracket(238, 76, 62, 196)}
${leftRows}

  <text x="337" y="160" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="12.5" font-weight="500">${esc(t.update)}</text>
  <line x1="316" y1="176" x2="356" y2="176" stroke="#205EA6" stroke-width="1.6" marker-end="url(#arrow-blue)" />

${vectorBracket(374, 76, 62, 196)}
${rightRows}

  <line x1="40" y1="324" x2="460" y2="324" stroke="#DAD8CE" stroke-width="1" stroke-dasharray="2 4" />
  <text x="250" y="356" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="15.5" font-weight="700">${esc(t.title)}</text>`)
}

// 8. qpu_input_vector_3qubit
function genInputVector3Qubit(t) {
  const bits = ['000', '001', '010', '011', '100', '101', '110', '111']
  const vals = ['0.5', '0', '0', '0.707', '0', '0', '0.5', '0']
  const rows = bits.map((b, i) => {
    const y = 84 + i * 28
    const v = vals[i]
    const hi = v !== '0'
    return `  <text x="164" y="${y}" text-anchor="end" fill="#6F6E69" font-family="${MONO}" font-size="12.5">${b}</text>
  ${hi ? `<rect x="189" y="${y - 16}" width="66" height="23" rx="4" fill="#E1EAEF" />` : ''}
  <text x="222" y="${y}" text-anchor="middle" fill="${hi ? '#205EA6' : '#6F6E69'}" font-family="${MONO}" font-size="14.5" font-weight="${hi ? '700' : '400'}">${v}</text>`
  }).join('\n')

  return wrapSvg(392, 304, `
  <text x="176" y="42" text-anchor="end" fill="#6F6E69" font-family="${SANS}" font-size="12">${esc(t.combos)}</text>
  <text x="222" y="42" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="13.5" font-weight="700">${esc(t.components)}</text>

${vectorBracket(180, 62, 84, 228)}
${rows}

  <path d="M294 62H304V290H294" stroke="#4385BE" stroke-width="1.6" />
  <text x="382" y="164" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="13.5" font-weight="700">${esc(t.qubits)}</text>
  <text x="382" y="188" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="13.5" font-weight="700">${esc(t.count)}</text>

  <line x1="40" y1="334" x2="460" y2="334" stroke="#DAD8CE" stroke-width="1" stroke-dasharray="2 4" />
  <text x="250" y="366" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="16" font-weight="700">${esc(t.title)}</text>`)
}

// 9. qpu_norm_preserved
function genNormPreserved(t) {
  return wrapSvg(404, 300, `
  <text x="108" y="60" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="13.5" font-weight="700">${esc(t.matrix)}</text>
  <text x="234" y="60" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="13.5" font-weight="700">${esc(t.input)}</text>
  <text x="380" y="60" text-anchor="middle" fill="#24837B" font-family="${SANS}" font-size="13.5" font-weight="700">${esc(t.newVec)}</text>

${vectorBracket(64, 88, 88, 88)}
  <rect x="72" y="90" width="36" height="42" fill="#FFFCF0" stroke="#DAD8CE" stroke-width="0.8" />
  <rect x="108" y="90" width="36" height="42" fill="#E1EAEF" stroke="#DAD8CE" stroke-width="0.8" />
  <rect x="72" y="132" width="36" height="42" fill="#E1EAEF" stroke="#DAD8CE" stroke-width="0.8" />
  <rect x="108" y="132" width="36" height="42" fill="#FFFCF0" stroke="#DAD8CE" stroke-width="0.8" />
  <rect x="72" y="90" width="72" height="84" stroke="#205EA6" stroke-width="1.4" />
  <text x="90" y="116" text-anchor="middle" fill="#6F6E69" font-family="${MONO}" font-size="14">0</text>
  <text x="126" y="116" text-anchor="middle" fill="#205EA6" font-family="${MONO}" font-size="15" font-weight="700">1</text>
  <text x="90" y="158" text-anchor="middle" fill="#205EA6" font-family="${MONO}" font-size="15" font-weight="700">1</text>
  <text x="126" y="158" text-anchor="middle" fill="#6F6E69" font-family="${MONO}" font-size="14">0</text>

  <text x="182" y="138" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="17" font-weight="600">×</text>

${vectorBracket(208, 88, 52, 88)}
  <rect x="217" y="92" width="34" height="38" rx="4" fill="#E1EAEF" />
  <text x="234" y="117" text-anchor="middle" fill="#205EA6" font-family="${MONO}" font-size="17" font-weight="700">1</text>
  <text x="234" y="160" text-anchor="middle" fill="#6F6E69" font-family="${MONO}" font-size="17">0</text>

  <line x1="280" y1="132" x2="324" y2="132" stroke="#205EA6" stroke-width="1.8" marker-end="url(#arrow-blue)" />

${vectorBracket(354, 88, 52, 88)}
  <text x="380" y="117" text-anchor="middle" fill="#6F6E69" font-family="${MONO}" font-size="17">0</text>
  <rect x="363" y="134" width="34" height="38" rx="4" fill="#E1EEEA" />
  <text x="380" y="159" text-anchor="middle" fill="#24837B" font-family="${MONO}" font-size="17" font-weight="700">1</text>

  <rect x="162" y="200" width="132" height="52" rx="6" fill="#E8ECEE" />
  <text x="228" y="220" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="11.5" font-weight="500">${esc(t.normLine1)}</text>
  <text x="228" y="240" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="13" font-weight="700">${esc(t.normLine2)}</text>

  <rect x="310" y="200" width="132" height="52" rx="6" fill="#E1EEEA" />
  <text x="376" y="220" text-anchor="middle" fill="#24837B" font-family="${SANS}" font-size="11.5" font-weight="500">${esc(t.normLine1)}</text>
  <text x="376" y="240" text-anchor="middle" fill="#24837B" font-family="${SANS}" font-size="13" font-weight="700">${esc(t.normLine2)}</text>
  <text x="376" y="274" text-anchor="middle" fill="#24837B" font-family="${SANS}" font-size="13" font-weight="700">${esc(t.unchanged)}</text>

  <line x1="40" y1="326" x2="460" y2="326" stroke="#DAD8CE" stroke-width="1" stroke-dasharray="2 4" />
  <text x="250" y="356" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="15.5" font-weight="700">${esc(t.title1)}</text>
  <text x="250" y="378" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="15.5" font-weight="700">${esc(t.title2)}</text>`)
}

// 10. qpu_reversible_matrix
function genReversibleMatrix(t) {
  return wrapSvg(414, 320, `
  <text x="250" y="54" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="14" font-weight="700">${esc(t.mulA)}</text>
  <path d="M116 98V72H384V96" stroke="#205EA6" stroke-width="1.6" marker-end="url(#arrow-blue)" />

  <rect x="66" y="98" width="100" height="152" rx="8" fill="#FFFCF0" stroke="#205EA6" stroke-width="1.5" />
  <text x="116" y="126" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="13" font-weight="700">${esc(t.origState)}</text>
${vectorBracket(96, 144, 40, 66)}
  <rect x="105" y="148" width="22" height="27" rx="3" fill="#E1EAEF" />
  <text x="116" y="167" text-anchor="middle" fill="#205EA6" font-family="${MONO}" font-size="16" font-weight="700">1</text>
  <text x="116" y="200" text-anchor="middle" fill="#6F6E69" font-family="${MONO}" font-size="16">0</text>
  <text x="116" y="236" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="12.5" font-weight="700">${esc(t.restored)}</text>

  <rect x="334" y="98" width="100" height="152" rx="8" fill="#FFFCF0" stroke="#24837B" stroke-width="1.5" />
  <text x="384" y="126" text-anchor="middle" fill="#24837B" font-family="${SANS}" font-size="13" font-weight="700">${esc(t.newState)}</text>
${vectorBracket(354, 144, 60, 66)}
  <rect x="363" y="148" width="42" height="27" rx="3" fill="#E1EEEA" />
  <text x="384" y="167" text-anchor="middle" fill="#24837B" font-family="${MONO}" font-size="15.5" font-weight="700">0.6</text>
  <rect x="363" y="179" width="42" height="27" rx="3" fill="#E1EEEA" />
  <text x="384" y="198" text-anchor="middle" fill="#24837B" font-family="${MONO}" font-size="15.5" font-weight="700">0.8</text>

  <path d="M384 250V282H116V252" stroke="#24837B" stroke-width="1.6" marker-end="url(#arrow-teal)" />
  <text x="250" y="309" text-anchor="middle" fill="#24837B" font-family="${SANS}" font-size="14" font-weight="700">${esc(t.mulAInv)}</text>

  <line x1="40" y1="354" x2="460" y2="354" stroke="#DAD8CE" stroke-width="1" stroke-dasharray="2 4" />
  <text x="250" y="386" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="15" font-weight="700">${esc(t.title)}</text>`)
}

// 11. qpu_measurement_prob
function genMeasurementProb(t) {
  const bits = ['000', '001', '010', '011', '100', '101', '110', '111']
  const leftVals = ['0', '0.5', '0.707', '0', '0', '0', '0', '0.5']
  const midVals = ['', '0.5²', '0.707²', '', '', '', '', '0.5²']
  const rightVals = ['0%', '25%', '50%', '0%', '0%', '0%', '0%', '25%']

  const rows = bits.map((b, i) => {
    const y = 108 + i * 26
    const lv = leftVals[i]
    const mv = midVals[i]
    const rv = rightVals[i]
    const hi = lv !== '0'
    return `  <text x="96" y="${y}" text-anchor="end" fill="#6F6E69" font-family="${MONO}" font-size="12">${b}</text>
  ${hi ? `<rect x="119" y="${y - 15}" width="54" height="21" rx="3" fill="#E1EAEF" />` : ''}
  <text x="146" y="${y}" text-anchor="middle" fill="${hi ? '#205EA6' : '#6F6E69'}" font-family="${MONO}" font-size="13.5" font-weight="${hi ? '700' : '400'}">${lv}</text>
  ${mv ? `<line x1="187" y1="${y - 4}" x2="202" y2="${y - 4}" stroke="#DAD8CE" stroke-width="1.2" />
  <text x="254" y="${y}" text-anchor="middle" fill="#205EA6" font-family="${MONO}" font-size="12.5">${mv}</text>
  <line x1="308" y1="${y - 4}" x2="323" y2="${y - 4}" stroke="#DAD8CE" stroke-width="1.2" />` : ''}
  ${hi ? `<rect x="335" y="${y - 15}" width="82" height="21" rx="3" fill="#E1EEEA" />` : ''}
  <text x="376" y="${y}" text-anchor="middle" fill="${hi ? '#24837B' : '#6F6E69'}" font-family="${MONO}" font-size="13.5" font-weight="${hi ? '700' : '400'}">${rv}</text>`
  }).join('\n')

  return wrapSvg(426, 336, `
  <text x="130" y="54" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="13.5" font-weight="700">${esc(t.afterState)}</text>
  <text x="256" y="58" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="13" font-weight="700">${esc(t.squareEach)}</text>
  <line x1="204" y1="76" x2="308" y2="76" stroke="#205EA6" stroke-width="1.6" marker-end="url(#arrow-blue)" />
  <text x="376" y="54" text-anchor="middle" fill="#24837B" font-family="${SANS}" font-size="13.5" font-weight="700">${esc(t.prob)}</text>

${vectorBracket(110, 88, 72, 210)}
${vectorBracket(326, 88, 100, 210)}
${rows}

  <text x="376" y="324" text-anchor="middle" fill="#24837B" font-family="${SANS}" font-size="13" font-weight="700">${esc(t.total)}</text>
  <line x1="40" y1="368" x2="460" y2="368" stroke="#DAD8CE" stroke-width="1" stroke-dasharray="2 4" />
  <text x="250" y="400" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="15.5" font-weight="700">${esc(t.title)}</text>`)
}

// 12. qpu_measurement_outcome
function genMeasurementOutcome(t) {
  const bits = ['000', '001', '010', '011', '100', '101', '110', '111']
  const probs = ['0%', '25%', '50%', '0%', '0%', '0%', '0%', '25%']
  const leftRows = bits.map((b, i) => {
    const y = 138 + i * 24
    const p = probs[i]
    const hi = p !== '0%'
    return `  <text x="76" y="${y}" text-anchor="end" fill="#6F6E69" font-family="${MONO}" font-size="11.5">${b}</text>
  ${hi ? `<rect x="94" y="${y - 14}" width="48" height="19" rx="3" fill="#E1EEEA" />` : ''}
  <text x="118" y="${y}" text-anchor="middle" fill="${hi ? '#24837B' : '#6F6E69'}" font-family="${MONO}" font-size="12.5" font-weight="${hi ? '700' : '400'}">${p}</text>`
  }).join('\n')

  const candidates = [
    { x: 234, pct: '25%', label: '001', oneIdx: 1 },
    { x: 324, pct: '50%', label: '010', oneIdx: 2 },
    { x: 414, pct: '25%', label: '111', oneIdx: 7 },
  ]
  const candSvgs = candidates.map(c => {
    const rows = bits.map((_, i) => {
      const y = 138 + i * 24
      const hi = i === c.oneIdx
      return `  ${hi ? `<rect x="${c.x + 10}" y="${y - 14}" width="20" height="19" rx="3" fill="#E1EAEF" />` : ''}
  <text x="${c.x + 20}" y="${y}" text-anchor="middle" fill="${hi ? '#205EA6' : '#6F6E69'}" font-family="${MONO}" font-size="12.5" font-weight="${hi ? '700' : '400'}">${hi ? '1' : '0'}</text>`
    }).join('\n')
    return `  <text x="${c.x + 20}" y="78" text-anchor="middle" fill="#24837B" font-family="${MONO}" font-size="12.5" font-weight="700">${c.pct}</text>
  <text x="${c.x + 20}" y="104" text-anchor="middle" fill="#205EA6" font-family="${MONO}" font-size="12.5" font-weight="700">${c.label}</text>
${vectorBracket(c.x, 120, 40, 194)}
${rows}`
  }).join('\n')

  return wrapSvg(434, 342, `
  <text x="100" y="78" text-anchor="middle" fill="#24837B" font-family="${SANS}" font-size="13.5" font-weight="700">${esc(t.prob)}</text>
  <text x="196" y="46" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="11.5" font-weight="700">${esc(t.choose1)}</text>
  <text x="196" y="64" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="11.5" font-weight="700">${esc(t.choose2)}</text>
  <line x1="162" y1="76" x2="232" y2="76" stroke="#205EA6" stroke-width="1.6" marker-end="url(#arrow-blue)" />

${vectorBracket(86, 120, 64, 194)}
${leftRows}
${candSvgs}
  <text x="299" y="216" text-anchor="middle" fill="#6F6E69" font-family="${SANS}" font-size="11">${esc(t.or)}</text>
  <text x="389" y="216" text-anchor="middle" fill="#6F6E69" font-family="${SANS}" font-size="11">${esc(t.or)}</text>

  <text x="250" y="340" text-anchor="middle" fill="#6F6E69" font-family="${SANS}" font-size="12">${esc(t.caption)}</text>
  <line x1="40" y1="376" x2="460" y2="376" stroke="#DAD8CE" stroke-width="1" stroke-dasharray="2 4" />
  <text x="250" y="408" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="15.5" font-weight="700">${esc(t.title)}</text>`)
}

// 13. circuit_matrix_bridge
function genCircuitMatrixBridge(t) {
  return wrapSvg(338, 266, `
  <text x="56" y="36" fill="#6F6E69" font-family="${SANS}" font-size="11" font-weight="600">${esc(t.topLabel)}</text>
  <text x="408" y="36" text-anchor="end" fill="#878580" font-family="${SANS}" font-size="10.5">${esc(t.execDir)}</text>
  <line x1="414" y1="32.5" x2="444" y2="32.5" stroke="#878580" stroke-width="1.2" marker-end="url(#arrow-muted)" />

  <line x1="56" y1="74" x2="444" y2="74" stroke="#6F6E69" stroke-width="1.5" />
  <line x1="56" y1="118" x2="444" y2="118" stroke="#6F6E69" stroke-width="1.5" />

  <rect x="84" y="59" width="36" height="30" rx="4" fill="#FFFCF0" stroke="#4385BE" stroke-width="1.4" />
  <text x="102" y="79" text-anchor="middle" fill="#205EA6" font-family="${MONO}" font-size="13" font-weight="600">|0⟩</text>
  <rect x="84" y="103" width="36" height="30" rx="4" fill="#FFFCF0" stroke="#4385BE" stroke-width="1.4" />
  <text x="102" y="123" text-anchor="middle" fill="#205EA6" font-family="${MONO}" font-size="13" font-weight="600">|0⟩</text>

  <rect x="186" y="58" width="32" height="32" rx="4" fill="#24837B" />
  <text x="202" y="79.5" text-anchor="middle" fill="#FFFCF0" font-family="${SANS}" font-size="15" font-weight="700">H</text>

  <line x1="302" y1="74" x2="302" y2="118" stroke="#24837B" stroke-width="2" />
  <circle cx="302" cy="74" r="5" fill="#24837B" />
  <circle cx="302" cy="118" r="12" fill="#24837B" />
  <line x1="296" y1="118" x2="308" y2="118" stroke="#FFFCF0" stroke-width="1.8" />
  <line x1="302" y1="112" x2="302" y2="124" stroke="#FFFCF0" stroke-width="1.8" />

  <g transform="translate(386, 58)">
    <rect width="32" height="32" rx="4" fill="#FFFCF0" stroke="#6F6E69" stroke-width="1.4" />
    <path d="M7 22C7 16 11 12 16 12C21 12 25 16 25 22" stroke="#6F6E69" stroke-width="1.5" stroke-linecap="round" />
    <line x1="16" y1="22" x2="22" y2="11" stroke="#6F6E69" stroke-width="1.5" stroke-linecap="round" />
    <circle cx="16" cy="22" r="1.8" fill="#6F6E69" />
  </g>
  <g transform="translate(386, 102)">
    <rect width="32" height="32" rx="4" fill="#FFFCF0" stroke="#6F6E69" stroke-width="1.4" />
    <path d="M7 22C7 16 11 12 16 12C21 12 25 16 25 22" stroke="#6F6E69" stroke-width="1.5" stroke-linecap="round" />
    <line x1="16" y1="22" x2="22" y2="11" stroke="#6F6E69" stroke-width="1.5" stroke-linecap="round" />
    <circle cx="16" cy="22" r="1.8" fill="#6F6E69" />
  </g>

  <line x1="102" y1="138" x2="102" y2="180" stroke="#4385BE" stroke-width="1.2" stroke-dasharray="3 3" marker-end="url(#arrow-blue)" />
  <line x1="202" y1="138" x2="202" y2="180" stroke="#24837B" stroke-width="1.2" stroke-dasharray="3 3" marker-end="url(#arrow-teal)" />
  <line x1="302" y1="138" x2="302" y2="180" stroke="#24837B" stroke-width="1.2" stroke-dasharray="3 3" marker-end="url(#arrow-teal)" />
  <line x1="402" y1="138" x2="402" y2="180" stroke="#6F6E69" stroke-width="1.2" stroke-dasharray="3 3" marker-end="url(#arrow-muted)" />

  <rect x="60" y="186" width="84" height="68" rx="6" fill="#EBF3F9" stroke="#4385BE" stroke-width="1.3" />
  <text x="102" y="209" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="11.5" font-weight="700">${esc(t.card1Title)}</text>
  <text x="102" y="226" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="10.5">${esc(t.card1Sub)}</text>
  <text x="102" y="244" text-anchor="middle" fill="#6F6E69" font-family="${SANS}" font-size="9.5">${esc(t.card1Note)}</text>

  <line x1="146" y1="220" x2="157" y2="220" stroke="#878580" stroke-width="1.3" marker-end="url(#arrow-muted)" />

  <rect x="160" y="186" width="84" height="68" rx="6" fill="#E6F4F1" stroke="#24837B" stroke-width="1.3" />
  <text x="202" y="209" text-anchor="middle" fill="#1C6B64" font-family="${SANS}" font-size="11.5" font-weight="700">${esc(t.card2Title)}</text>
  <text x="202" y="226" text-anchor="middle" fill="#1C6B64" font-family="${SANS}" font-size="10.5">${esc(t.card2Sub)}</text>
  <text x="202" y="244" text-anchor="middle" fill="#6F6E69" font-family="${SANS}" font-size="9.5">${esc(t.card2Note)}</text>

  <line x1="246" y1="220" x2="257" y2="220" stroke="#878580" stroke-width="1.3" marker-end="url(#arrow-muted)" />

  <rect x="260" y="186" width="84" height="68" rx="6" fill="#E6F4F1" stroke="#24837B" stroke-width="1.3" />
  <text x="302" y="209" text-anchor="middle" fill="#1C6B64" font-family="${SANS}" font-size="11.5" font-weight="700">${esc(t.card3Title)}</text>
  <text x="302" y="226" text-anchor="middle" fill="#1C6B64" font-family="${SANS}" font-size="10.5">${esc(t.card3Sub)}</text>
  <text x="302" y="244" text-anchor="middle" fill="#6F6E69" font-family="${SANS}" font-size="9.5">${esc(t.card3Note)}</text>

  <line x1="346" y1="220" x2="357" y2="220" stroke="#878580" stroke-width="1.3" marker-end="url(#arrow-muted)" />

  <rect x="360" y="186" width="84" height="68" rx="6" fill="#F2F0E5" stroke="#6F6E69" stroke-width="1.3" />
  <text x="402" y="209" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="11.5" font-weight="700">${esc(t.card4Title)}</text>
  <text x="402" y="226" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="10.5">${esc(t.card4Sub)}</text>
  <text x="402" y="244" text-anchor="middle" fill="#6F6E69" font-family="${SANS}" font-size="9.5">${esc(t.card4Note)}</text>

  <text x="60" y="274" fill="#6F6E69" font-family="${SANS}" font-size="11" font-weight="600">${esc(t.bottomLabel)}</text>

  <line x1="40" y1="292" x2="460" y2="292" stroke="#DAD8CE" stroke-width="1" stroke-dasharray="2 4" />
  <text x="250" y="320" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="13.5" font-weight="700">${esc(t.title)}</text>`)
}

// 14. probability_data_encoding (p_bit Fig 3)
function genProbabilityDataEncoding(t) {
  // Binary 0.11001001011... ≈ 0.7865 -> x on line from (332, 92) to (432, 192) is 332 + 78.6 = 410.6, y = 192 - 21.4 = 170.6
  return wrapSvg(294, 218, `
  <!-- Step labels -->
  <text x="108" y="42" text-anchor="middle" fill="#6F6E69" font-family="${SANS}" font-size="11.5" font-weight="600">${esc(t.step1)}</text>
  <text x="234" y="42" text-anchor="middle" fill="#6F6E69" font-family="${SANS}" font-size="11.5" font-weight="600">${esc(t.step2)}</text>
  <text x="382" y="42" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="11.5" font-weight="700">${esc(t.step3)}</text>

  <!-- Step 1: 3 minimal data cards -->
  <rect x="44" y="60" width="124" height="38" rx="6" fill="#FFFCF0" stroke="#DAD8CE" stroke-width="1.3" />
  <circle cx="62" cy="79" r="8.5" fill="#EBF3F9" stroke="#205EA6" stroke-width="1.1" />
  <ellipse cx="62" cy="79" rx="4.2" ry="8.5" stroke="#205EA6" stroke-width="0.9" />
  <line x1="53.5" y1="79" x2="70.5" y2="79" stroke="#205EA6" stroke-width="0.9" />
  <text x="76" y="83" fill="#100F0F" font-family="${SANS}" font-size="10" font-weight="500">${esc(t.wiki)}</text>

  <rect x="44" y="108" width="124" height="38" rx="6" fill="#FFFCF0" stroke="#DAD8CE" stroke-width="1.3" />
  <rect x="52" y="119" width="20" height="15" rx="3.5" fill="#F6E5E4" stroke="#AF3029" stroke-width="1.1" />
  <polygon points="60,123 60,130 66,126.5" fill="#AF3029" />
  <text x="76" y="131" fill="#100F0F" font-family="${SANS}" font-size="10" font-weight="500">${esc(t.youtube)}</text>

  <rect x="44" y="156" width="124" height="38" rx="6" fill="#FFFCF0" stroke="#DAD8CE" stroke-width="1.3" />
  ${cardIcon('cat', 62, 176)}
  <text x="76" y="179" fill="#100F0F" font-family="${SANS}" font-size="10" font-weight="500">${esc(t.cats)}</text>

  <!-- Arrow 1 -> 2 -->
  <line x1="172" y1="127" x2="186" y2="127" stroke="#878580" stroke-width="1.5" marker-end="url(#arrow-muted)" />

  <!-- Step 2: Binary stream box -->
  <rect x="192" y="64" width="88" height="126" rx="6" fill="#F2F0E5" stroke="#DAD8CE" stroke-width="1.3" />
  <rect x="198" y="72" width="76" height="18" rx="3" fill="#DDE7EC" />
  <text x="236" y="85" text-anchor="middle" fill="#205EA6" font-family="${MONO}" font-size="10.5" font-weight="700">11001001011</text>
  <text x="236" y="106" text-anchor="middle" fill="#6F6E69" font-family="${MONO}" font-size="10.5">01001001110</text>
  <text x="236" y="126" text-anchor="middle" fill="#6F6E69" font-family="${MONO}" font-size="10.5">11011101001</text>
  <text x="236" y="146" text-anchor="middle" fill="#6F6E69" font-family="${MONO}" font-size="10.5">01001111011</text>
  <text x="236" y="166" text-anchor="middle" fill="#6F6E69" font-family="${MONO}" font-size="10.5">10100100110</text>
  <text x="236" y="182" text-anchor="middle" fill="#878580" font-family="${MONO}" font-size="10">…</text>

  <!-- Arrow 2 -> 3 -->
  <line x1="284" y1="127" x2="302" y2="127" stroke="#205EA6" stroke-width="1.5" marker-end="url(#arrow-blue)" />

  <!-- Step 3: Probability line graph -->
  <line x1="326" y1="192" x2="444" y2="192" stroke="#6F6E69" stroke-width="1.2" marker-end="url(#arrow-muted)" />
  <line x1="326" y1="192" x2="326" y2="78" stroke="#6F6E69" stroke-width="1.2" marker-end="url(#arrow-muted)" />
  <text x="326" y="70" text-anchor="middle" fill="#6F6E69" font-family="${SANS}" font-size="10">${esc(t.yAxis)}</text>
  <text x="444" y="218" text-anchor="end" fill="#6F6E69" font-family="${SANS}" font-size="10">${esc(t.xAxis)}</text>
  <text x="321" y="96" text-anchor="end" fill="#6F6E69" font-family="${MONO}" font-size="9">1</text>
  <text x="321" y="203" text-anchor="end" fill="#6F6E69" font-family="${MONO}" font-size="9">0</text>
  <text x="426" y="203" text-anchor="middle" fill="#6F6E69" font-family="${MONO}" font-size="9">1</text>

  <!-- Line segment from (326, 92) to (426, 192) -->
  <line x1="326" y1="92" x2="426" y2="192" stroke="#4385BE" stroke-width="2.4" />
  <!-- Point at p0 = 0.7865 -> (404.6, 170.6) -->
  <line x1="404.6" y1="170.6" x2="404.6" y2="192" stroke="#24837B" stroke-width="1" stroke-dasharray="2.5 2" />
  <circle cx="404.6" cy="170.6" r="5" fill="#24837B" stroke="#FFFCF0" stroke-width="1.5" />

  <!-- Callout pointing to (404.6, 170.6) -->
  <rect x="348" y="88" width="106" height="36" rx="5" fill="#EBF3F9" stroke="#4385BE" stroke-width="1.1" />
  <text x="401" y="102" text-anchor="middle" fill="#205EA6" font-family="${SANS}" font-size="9.5" font-weight="600">${esc(t.binaryLabel)}</text>
  <text x="401" y="117" text-anchor="middle" fill="#100F0F" font-family="${MONO}" font-size="10" font-weight="700">${esc(t.binaryValue)}</text>
  <line x1="404.6" y1="124" x2="404.6" y2="162" stroke="#205EA6" stroke-width="1.2" marker-end="url(#arrow-blue)" />

  <!-- Title -->
  <line x1="40" y1="244" x2="460" y2="244" stroke="#DAD8CE" stroke-width="1" stroke-dasharray="2 4" />
  <text x="250" y="272" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="14" font-weight="700">${esc(t.title)}</text>`)
}

// 15. p_bit_line_01 (quiz answer attachment — exact 45-degree 1:1 square plot)
function genPBitLine01(t) {
  return wrapSvg(320, 244, `
  <!-- Subtle 50% guide lines (plot square: x=170..330, y=54..214, dx=dy=160) -->
  <line x1="250" y1="54" x2="250" y2="214" stroke="#E6E4D9" stroke-width="1" stroke-dasharray="3 3" />
  <line x1="170" y1="134" x2="330" y2="134" stroke="#E6E4D9" stroke-width="1" stroke-dasharray="3 3" />

  <!-- Axes -->
  <path d="M170 214 H346 M170 214 V38" fill="none" stroke="#6F6E69" stroke-width="1.3" />
  <path d="M341 210.5 L348 214 L341 217.5" fill="none" stroke="#6F6E69" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M166.5 43 L170 36 L173.5 43" fill="none" stroke="#6F6E69" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />

  <!-- Ticks -->
  <text x="162" y="58" text-anchor="end" fill="#6F6E69" font-family="${MONO}" font-size="10.5">100%</text>
  <text x="162" y="138" text-anchor="end" fill="#6F6E69" font-family="${MONO}" font-size="10.5">50%</text>
  <text x="162" y="218" text-anchor="end" fill="#6F6E69" font-family="${MONO}" font-size="10.5">0%</text>
  <text x="250" y="229" text-anchor="middle" fill="#6F6E69" font-family="${MONO}" font-size="10.5">50%</text>
  <text x="330" y="229" text-anchor="middle" fill="#6F6E69" font-family="${MONO}" font-size="10.5">100%</text>

  <!-- Axis labels -->
  <text x="170" y="29" text-anchor="middle" fill="#6F6E69" font-family="${SANS}" font-size="11.5" font-weight="600">${esc(t.yAxis)}</text>
  <text x="348" y="247" text-anchor="end" fill="#6F6E69" font-family="${SANS}" font-size="11.5" font-weight="600">${esc(t.xAxis)}</text>

  <!-- Exact 45-degree probability line segment -->
  <line x1="170" y1="54" x2="330" y2="214" stroke="#4385BE" stroke-width="3" stroke-linecap="round" />

  <!-- Midpoint projection lines -->
  <line x1="250" y1="134" x2="250" y2="214" stroke="#24837B" stroke-width="1.2" stroke-dasharray="3 3" />
  <line x1="170" y1="134" x2="250" y2="134" stroke="#24837B" stroke-width="1.2" stroke-dasharray="3 3" />

  <!-- Endpoints and midpoint -->
  <circle cx="170" cy="54" r="5.5" fill="#AF3029" stroke="#FFFCF0" stroke-width="1.5" />
  <circle cx="330" cy="214" r="5.5" fill="#AF3029" stroke="#FFFCF0" stroke-width="1.5" />
  <circle cx="250" cy="134" r="9.5" fill="rgba(36, 131, 123, 0.16)" />
  <circle cx="250" cy="134" r="5.5" fill="#24837B" stroke="#FFFCF0" stroke-width="1.8" />

  <!-- Point coordinate labels -->
  <text x="182" y="58" fill="#AF3029" font-family="${MONO}" font-size="11" font-weight="600">${esc(t.end1)}</text>
  <text x="342" y="203" fill="#AF3029" font-family="${MONO}" font-size="11" font-weight="600">${esc(t.end0)}</text>
  <text x="263" y="130" fill="#24837B" font-family="${MONO}" font-size="11" font-weight="600">${esc(t.mid)}</text>

  <line x1="40" y1="270" x2="460" y2="270" stroke="#DAD8CE" stroke-width="1" stroke-dasharray="2 4" />
  <text x="250" y="298" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="14" font-weight="700">${esc(t.title)}</text>`)
}

// 16–18. superposition quiz circle diagrams (Flexoki blue, no phase needle)
function genSuperpositionCircles(p0, p1) {
  return (t) => {
    const R = 52
    const r0 = (R * Math.sqrt(p0)).toFixed(2)
    const r1 = (R * Math.sqrt(p1)).toFixed(2)
    const disc0 = p0 > 0 ? `<circle cx="176" cy="108" r="${r0}" fill="#4385BE" />` : ''
    const disc1 = p1 > 0 ? `<circle cx="324" cy="108" r="${r1}" fill="#4385BE" />` : ''
    return wrapSvg(250, 174, `
  <!-- |0> circle -->
  <circle cx="176" cy="108" r="${R}" fill="#FFFCF0" stroke="#4385BE" stroke-width="2" />
  ${disc0}
  <text x="176" y="180" text-anchor="middle" fill="#100F0F" font-family="${MONO}" font-size="14" font-weight="600">|0⟩</text>

  <!-- |1> circle -->
  <circle cx="324" cy="108" r="${R}" fill="#FFFCF0" stroke="#4385BE" stroke-width="2" />
  ${disc1}
  <text x="324" y="180" text-anchor="middle" fill="#100F0F" font-family="${MONO}" font-size="14" font-weight="600">|1⟩</text>

  <line x1="40" y1="202" x2="460" y2="202" stroke="#DAD8CE" stroke-width="1" stroke-dasharray="2 4" />
  <text x="250" y="230" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="14" font-weight="700">${esc(t.title)}</text>`)
  }
}

// 19–20. phase quiz circle diagrams (Flexoki blue + phase needle, 0° = 12 o'clock, CCW positive)
function genPhaseCircles(p0, deg0, p1, deg1) {
  return (t) => {
    const R = 52
    const circleMarkup = (cx, p, deg, ket) => {
      const r = R * Math.sqrt(p)
      const rad = (deg * Math.PI) / 180
      const x2 = (cx - Math.sin(rad) * r).toFixed(2)
      const y2 = (108 - Math.cos(rad) * r).toFixed(2)
      const disc = p > 0 ? `<circle cx="${cx}" cy="108" r="${r.toFixed(2)}" fill="#4385BE" />` : ''
      const needle = p > 0 ? `<line x1="${cx}" y1="108" x2="${x2}" y2="${y2}" stroke="#100F0F" stroke-width="2" stroke-linecap="round" />` : ''
      return `
  <circle cx="${cx}" cy="108" r="${R}" fill="#FFFCF0" stroke="#4385BE" stroke-width="2" />
  ${disc}
  ${needle}
  <text x="${cx}" y="180" text-anchor="middle" fill="#100F0F" font-family="${MONO}" font-size="14" font-weight="600">${ket}</text>`
    }
    return wrapSvg(250, 174, `${circleMarkup(176, p0, deg0, '|0⟩')}${circleMarkup(324, p1, deg1, '|1⟩')}

  <line x1="40" y1="202" x2="460" y2="202" stroke="#DAD8CE" stroke-width="1" stroke-dasharray="2 4" />
  <text x="250" y="230" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="14" font-weight="700">${esc(t.title)}</text>`)
  }
}

// 21. argument_of_complex (circle_notation quiz diagram)
function genArgumentOfComplex(t) {
  return wrapSvg(280, 204, `
  <!-- Axes through center (250, 128) -->
  <path d="M110 128 H392 M250 212 V34" fill="none" stroke="#6F6E69" stroke-width="1.4" />
  <path d="M387 124.5 L394 128 L387 131.5" fill="none" stroke="#6F6E69" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M246.5 39 L250 32 L253.5 39" fill="none" stroke="#6F6E69" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />

  <text x="394" y="147" text-anchor="end" fill="#575653" font-family="${SANS}" font-size="11.5" font-weight="600">${esc(t.realAxis)}</text>
  <text x="258" y="38" text-anchor="start" fill="#575653" font-family="${SANS}" font-size="11.5" font-weight="600">${esc(t.imagAxis)}</text>

  <!-- Reference circle -->
  <circle cx="250" cy="128" r="76" fill="none" stroke="#DAD8CE" stroke-width="1.4" stroke-dasharray="4 3" />

  <!-- Projections and vector to (a, b) at 38 deg -->
  <line x1="310" y1="81" x2="310" y2="128" stroke="#878580" stroke-width="1.1" stroke-dasharray="3 3" />
  <line x1="250" y1="81" x2="310" y2="81" stroke="#878580" stroke-width="1.1" stroke-dasharray="3 3" />
  <path d="M286 128 A36 36 0 0 0 278.4 105.8" fill="none" stroke="#24837B" stroke-width="2.2" />
  <line x1="250" y1="128" x2="310" y2="81" stroke="#205EA6" stroke-width="2.4" stroke-linecap="round" />
  <circle cx="310" cy="81" r="5" fill="#24837B" stroke="#FFFCF0" stroke-width="1.8" />

  <text x="319" y="77" fill="#100F0F" font-family="${MONO}" font-size="12" font-weight="600">${esc(t.point)}</text>
  <text x="292" y="116" fill="#24837B" font-family="${SANS}" font-size="12" font-weight="700">${esc(t.arg)}</text>

  <line x1="40" y1="232" x2="460" y2="232" stroke="#DAD8CE" stroke-width="1" stroke-dasharray="2 4" />
  <text x="250" y="260" text-anchor="middle" fill="#100F0F" font-family="${SANS}" font-size="14" font-weight="700">${esc(t.title)}</text>`)
}

const specs = [
  ['search_linear', 'search_linear.svg', genSearchLinear],
  ['search_quantum', 'search_quantum.svg', genSearchQuantum],
  ['public_key_crypto', 'public_key_crypto.svg', genPublicKeyCrypto],
  ['factoring_time', 'factoring_time.svg', genFactoringTime],
  ['qpu_cpu_roles', 'qpu_cpu_roles.svg', genQpuCpuRoles],
  ['qpu_gpu_vs_qpu', 'qpu_gpu_vs_qpu.svg', genQpuGpuVsQpu],
  ['qpu_matrix_and_state', 'what_qpu_do_faster/qpu_matrix_and_state.svg', genMatrixAndState],
  ['qpu_input_vector_3qubit', 'what_qpu_do_faster/qpu_input_vector_3qubit.svg', genInputVector3Qubit],
  ['qpu_norm_preserved', 'what_qpu_do_faster/qpu_norm_preserved.svg', genNormPreserved],
  ['qpu_reversible_matrix', 'what_qpu_do_faster/qpu_reversible_matrix.svg', genReversibleMatrix],
  ['qpu_measurement_prob', 'what_qpu_do_faster/qpu_measurement_prob.svg', genMeasurementProb],
  ['qpu_measurement_outcome', 'what_qpu_do_faster/qpu_measurement_outcome.svg', genMeasurementOutcome],
  ['circuit_matrix_bridge', 'quantum-circuit/circuit_matrix_bridge.svg', genCircuitMatrixBridge],
  ['probability_data_encoding', 'p-bit/probability_data_encoding.svg', genProbabilityDataEncoding],
  ['p_bit_line_01', 'p-bit/p_bit_line_01.svg', genPBitLine01],
  ['superposition_100_0', 'superposition/superposition_100_0.svg', genSuperpositionCircles(1, 0)],
  ['superposition_0_100', 'superposition/superposition_0_100.svg', genSuperpositionCircles(0, 1)],
  ['superposition_50_50', 'superposition/superposition_50_50.svg', genSuperpositionCircles(0.5, 0.5)],
  ['phase_needle', 'phase/phase_needle.svg', genPhaseCircles(0.24, 114, 0.76, -39)],
  ['phase_measured_0_100', 'phase/phase_measured_0_100.svg', genPhaseCircles(0, 0, 1, 0)],
  ['argument_of_complex', 'circle-notation/argument_of_complex.svg', genArgumentOfComplex],
]

let count = 0
for (const [locale, translations] of Object.entries(dict)) {
  const prefix = locale === 'ja' ? 'public/images' : `public/images/${locale}`
  for (const [key, relPath, render] of specs) {
    const outPath = join(root, prefix, relPath)
    mkdirSync(dirname(outPath), { recursive: true })
    writeFileSync(outPath, render(translations[key]), 'utf8')
    count++
  }
}
console.log(`Generated ${count} localized intro SVGs (${Object.keys(dict).join(', ')}).`)
