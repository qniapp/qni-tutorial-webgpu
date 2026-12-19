import type { Locale } from './routing'

export interface CapacitorBitStrings {
  figureLabel: string
  svgLabel: string
  capacitor: string
  toCircuit: string
  bitValue: string
  chargeAmount: string
  threshold: string
  thresholdHelp: string
  valueTemplate: string
  noscript: string
}

export interface QuantumBitStrings {
  figureLabel: string
  svgLabel: string
  electronSpin: string
  ratioHeading: string
  spinDirection: string
  upZero: string
  downOne: string
  sideways: string
  superposition: string
  dirUp: string
  dirDown: string
  dirSideways: string
  dirDiagonal: string
  valueTemplate: string
  help: string
  noscript: string
}

export interface MatrixMultiplicationStrings {
  figureLabel: string
  classicTitle: string
  classicSteps: string
  qpuTitle: string
  qpuSteps: string
  matrixLabel: string
  matrixAria: string
  vectorLabel: string
  vectorAria: string
  resultLabel: string
  resultAria: string
  workAria: string
  row1Aria: string
  row2Aria: string
  classicSliderAria: string
  qpuSliderAria: string
  noscript: string
  stepValueTemplate: string
  classicDescriptions: [string, string, string, string, string, string, string]
  qpuStartDescription: string
  qpuDoneDescription: string
  rowResultTemplate: string
  pendingLabel: string
}

export const capacitorBitStrings: Record<Locale, CapacitorBitStrings> = {
  ja: {
    figureLabel: '従来のコンピュータのビットの実装例であるコンデンサ',
    svgLabel: '上下の極板にたまる負と正の電荷。電荷量は下のスライダーで変えられます。',
    capacitor: 'コンデンサ',
    toCircuit: '回路へ',
    bitValue: 'ビットの値',
    chargeAmount: '電荷量',
    threshold: 'しきい値 50%',
    thresholdHelp: 'しきい値は 50%。電荷量が 50% 未満ならビットの値は 0、50% 以上なら 1 です。',
    valueTemplate: '電荷量 {value}%、ビットの値 {bit}',
    noscript: 'この図を操作するには JavaScript を有効にしてください。50% 未満は 0、50% 以上は 1 と判定します。',
  },
  en: {
    figureLabel: 'A capacitor as a classical bit implementation',
    svgLabel: 'Negative and positive charges on the top and bottom plates. Use the slider below to change the charge amount.',
    capacitor: 'Capacitor',
    toCircuit: 'To circuit',
    bitValue: 'Bit value',
    chargeAmount: 'Charge',
    threshold: 'Threshold 50%',
    thresholdHelp: 'The threshold is 50%. Below 50% charge the bit value is 0; at 50% or above it is 1.',
    valueTemplate: 'Charge {value}%, bit value {bit}',
    noscript: 'Enable JavaScript to interact with this diagram. Below 50% is 0; 50% or above is 1.',
  },
  'zh-cn': {
    figureLabel: '作为经典比特实现示例的电容器',
    svgLabel: '上下极板上积聚的负电荷和正电荷。可通过下方滑块改变电荷量。',
    capacitor: '电容器',
    toCircuit: '接电路',
    bitValue: '比特值',
    chargeAmount: '电荷量',
    threshold: '阈值 50%',
    thresholdHelp: '阈值为 50%。电荷量低于 50% 时比特值为 0，达到或超过 50% 时为 1。',
    valueTemplate: '电荷量 {value}%，比特值 {bit}',
    noscript: '请启用 JavaScript 以操作此图。低于 50% 判定为 0，50% 及以上判定为 1。',
  },
}

export const quantumBitStrings: Record<Locale, QuantumBitStrings> = {
  ja: {
    figureLabel: '電子スピンで表す量子のビット',
    svgLabel: '電子スピンの向きと、0 と 1 の割合。下のスライダーで向きを変えられます。',
    electronSpin: '電子スピン',
    ratioHeading: '0 と 1 の割合',
    spinDirection: 'スピンの向き',
    upZero: '上向き · 0',
    downOne: '下向き · 1',
    sideways: '横向き',
    superposition: '重ね合わせ',
    dirUp: '上向き',
    dirDown: '下向き',
    dirSideways: '横向き',
    dirDiagonal: '斜め',
    valueTemplate: '{direction}、{state}。0 の割合 {zero}%、1 の割合 {one}%',
    help: '左右の矢印キーで向きを変えられます。上向きなら 0、下向きなら 1、その間は 0 と 1 の重ね合わせ。割合は、測ったときにそれぞれの値が出る確率を表します。',
    noscript: 'スピンの向きを変えるには JavaScript を有効にしてください。',
  },
  en: {
    figureLabel: 'A quantum bit represented by electron spin',
    svgLabel: 'Electron spin direction and the probabilities of 0 and 1. Use the slider below to change the direction.',
    electronSpin: 'Electron spin',
    ratioHeading: '0 and 1 weights',
    spinDirection: 'Spin direction',
    upZero: 'Up · 0',
    downOne: 'Down · 1',
    sideways: 'Sideways',
    superposition: 'Superposition',
    dirUp: 'Up',
    dirDown: 'Down',
    dirSideways: 'Sideways',
    dirDiagonal: 'Diagonal',
    valueTemplate: '{direction}, {state}. 0 weight {zero}%, 1 weight {one}%',
    help: 'Use the left and right arrow keys to change the direction. Up is 0, down is 1, and in between is a superposition of 0 and 1. The weights show the probability of measuring each value.',
    noscript: 'Enable JavaScript to change the spin direction.',
  },
  'zh-cn': {
    figureLabel: '用电子自旋表示的量子比特',
    svgLabel: '电子自旋的方向以及 0 和 1 的比例。可通过下方滑块改变方向。',
    electronSpin: '电子自旋',
    ratioHeading: '0 与 1 的比例',
    spinDirection: '自旋方向',
    upZero: '向上 · 0',
    downOne: '向下 · 1',
    sideways: '横向',
    superposition: '叠加态',
    dirUp: '向上',
    dirDown: '向下',
    dirSideways: '横向',
    dirDiagonal: '倾斜',
    valueTemplate: '{direction}，{state}。0 的比例 {zero}%，1 的比例 {one}%',
    help: '可用左右方向键改变方向。向上为 0，向下为 1，中间为 0 与 1 的叠加态。比例表示测量时得到各个值的概率。',
    noscript: '请启用 JavaScript 以改变自旋方向。',
  },
}

export const matrixMultiplicationStrings: Record<Locale, MatrixMultiplicationStrings> = {
  ja: {
    figureLabel: '従来の計算と QPU のステップ数の比較',
    classicTitle: '従来の計算',
    classicSteps: '6 ステップ',
    qpuTitle: 'QPU',
    qpuSteps: '1 ステップ',
    matrixLabel: '行列',
    matrixAria: '行列、1 行目 0.8、マイナス 0.6、2 行目 0.6、0.8',
    vectorLabel: 'ベクトル',
    vectorAria: 'ベクトル、0.8、0.6',
    resultLabel: '結果',
    resultAria: '結果ベクトル',
    workAria: '行ごとの途中計算',
    row1Aria: '1 行目',
    row2Aria: '2 行目',
    classicSliderAria: '従来の計算のステップ',
    qpuSliderAria: 'QPUのステップ',
    noscript: 'スライダーで計算をたどるには JavaScript を有効にしてください。',
    stepValueTemplate: '{value} / {max} ステップ。{description}',
    classicDescriptions: [
      '開始：掛けて、足して、1 行ずつ。',
      '1 行目：0.8 × 0.8 = 0.64',
      '1 行目：(-0.6) × 0.6 = -0.36',
      '1 行目：0.64 + (-0.36) = 0.28',
      '2 行目：0.6 × 0.8 = 0.48',
      '2 行目：0.8 × 0.6 = 0.48',
      '2 行目：0.48 + 0.48 = 0.96',
    ],
    qpuStartDescription: '開始：行列とベクトルの全体を、一度に。',
    qpuDoneDescription: '全体を一度に計算：結果は 0.28 と 0.96。',
    rowResultTemplate: '{row} 行目の結果、{result}',
    pendingLabel: '未計算',
  },
  en: {
    figureLabel: 'Comparison of step counts between classical computation and a QPU',
    classicTitle: 'Classical',
    classicSteps: '6 steps',
    qpuTitle: 'QPU',
    qpuSteps: '1 step',
    matrixLabel: 'Matrix',
    matrixAria: 'Matrix, row 1: 0.8, -0.6; row 2: 0.6, 0.8',
    vectorLabel: 'Vector',
    vectorAria: 'Vector, 0.8, 0.6',
    resultLabel: 'Result',
    resultAria: 'Result vector',
    workAria: 'Intermediate calculation per row',
    row1Aria: 'Row 1',
    row2Aria: 'Row 2',
    classicSliderAria: 'Classical computation step',
    qpuSliderAria: 'QPU step',
    noscript: 'Enable JavaScript to step through the calculation with the sliders.',
    stepValueTemplate: 'Step {value} of {max}. {description}',
    classicDescriptions: [
      'Start: multiply and add, one row at a time.',
      'Row 1: 0.8 × 0.8 = 0.64',
      'Row 1: (-0.6) × 0.6 = -0.36',
      'Row 1: 0.64 + (-0.36) = 0.28',
      'Row 2: 0.6 × 0.8 = 0.48',
      'Row 2: 0.8 × 0.6 = 0.48',
      'Row 2: 0.48 + 0.48 = 0.96',
    ],
    qpuStartDescription: 'Start: apply the matrix to the whole vector at once.',
    qpuDoneDescription: 'Computed all at once: result is 0.28 and 0.96.',
    rowResultTemplate: 'Row {row} result: {result}',
    pendingLabel: 'not yet computed',
  },
  'zh-cn': {
    figureLabel: '传统计算与 QPU 步骤数对比',
    classicTitle: '传统计算',
    classicSteps: '6 步',
    qpuTitle: 'QPU',
    qpuSteps: '1 步',
    matrixLabel: '矩阵',
    matrixAria: '矩阵，第 1 行 0.8、-0.6，第 2 行 0.6、0.8',
    vectorLabel: '向量',
    vectorAria: '向量，0.8、0.6',
    resultLabel: '结果',
    resultAria: '结果向量',
    workAria: '各行中间计算',
    row1Aria: '第 1 行',
    row2Aria: '第 2 行',
    classicSliderAria: '传统计算步骤',
    qpuSliderAria: 'QPU 步骤',
    noscript: '请启用 JavaScript 以使用滑块逐步查看计算过程。',
    stepValueTemplate: '第 {value} / {max} 步。{description}',
    classicDescriptions: [
      '开始：逐行相乘并相加。',
      '第 1 行：0.8 × 0.8 = 0.64',
      '第 1 行：(-0.6) × 0.6 = -0.36',
      '第 1 行：0.64 + (-0.36) = 0.28',
      '第 2 行：0.6 × 0.8 = 0.48',
      '第 2 行：0.8 × 0.6 = 0.48',
      '第 2 行：0.48 + 0.48 = 0.96',
    ],
    qpuStartDescription: '开始：一次性对整个矩阵与向量完成运算。',
    qpuDoneDescription: '一步完成全部计算：结果为 0.28 和 0.96。',
    rowResultTemplate: '第 {row} 行结果：{result}',
    pendingLabel: '尚未计算',
  },
}
