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

export interface ProbabilityLineStrings {
  coinFigureLabel: string
  coinSvgLabel: string
  coinXLabel: string
  coinYLabel: string
  coinXShort: string
  coinYShort: string
  coinCaption: string
  coinPresets: Array<{ label: string; value: number }>
  compFigureLabel: string
  compSvgLabel: string
  compXLabel: string
  compYLabel: string
  compXShort: string
  compYShort: string
  compCaption: string
  compLegendClassical: string
  compLegendProbabilistic: string
  compBadgeClassical0: string
  compBadgeClassical1: string
  compBadgeProbabilistic: string
  compPresets: Array<{ label: string; value: number }>
  totalLabel: string
  sliderAriaCoin: string
  sliderAriaComp: string
  valueTemplate: string
  noscript: string
}

export interface ProbabilisticBitLabStrings {
  figureLabel: string
  stateHeading: string
  prob0Label: string
  prob1Label: string
  sliderAria: string
  flipButton: string
  measure1Button: string
  measure10Button: string
  measure100Button: string
  resetButton: string
  lastOutcomeLabel: string
  lastOutcomeEmpty: string
  statsHeading: string
  totalTrialsTemplate: string
  countTemplate: string
  theoryMarkerLabel: string
  caption: string
  noscript: string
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

export const probabilityLineStrings: Record<Locale, ProbabilityLineStrings> = {
  ja: {
    coinFigureLabel: 'コインの表と裏が出る確率のグラフ',
    coinSvgLabel: '表と裏の確率を表す線分グラフ。点または下のスライダーで確率を変えられます。',
    coinXLabel: '表の出る確率',
    coinYLabel: '裏の出る確率',
    coinXShort: '表',
    coinYShort: '裏',
    coinCaption: 'コインの表と裏が出る確率の組。グラフ上の点やスライダーを動かすと、合計 100% を保ったまま線分上を移動します。',
    coinPresets: [
      { label: '偏りなし (50 / 50)', value: 50 },
      { label: '表が出やすい (60.8 / 39.2)', value: 60.8 },
      { label: '両面が裏 (0 / 100)', value: 0 },
    ],
    compFigureLabel: '古典ビットと確率的ビットが取りうる状態の比較グラフ',
    compSvgLabel: '古典ビットの 2 点と確率的ビットの線分を比較するグラフ。点または下のスライダーで状態を変えられます。',
    compXLabel: '0 の出る確率',
    compYLabel: '1 の出る確率',
    compXShort: '0',
    compYShort: '1',
    compCaption: '古典ビット（赤い 2 点）と確率的ビット（青い線分）が取りうる状態の比較。',
    compLegendClassical: '古典ビット（2 点だけ）',
    compLegendProbabilistic: '確率的ビット（線分上のすべて）',
    compBadgeClassical0: '確定状態 0（古典ビットと同じ）',
    compBadgeClassical1: '確定状態 1（古典ビットと同じ）',
    compBadgeProbabilistic: '確率的な状態（確率的ビット特有）',
    compPresets: [
      { label: '確定 0', value: 100 },
      { label: '60 / 40', value: 60 },
      { label: '50 / 50', value: 50 },
      { label: '確定 1', value: 0 },
    ],
    totalLabel: '合計',
    sliderAriaCoin: '表の出る確率 (%)',
    sliderAriaComp: '0 の出る確率 (%)',
    valueTemplate: '{xLabel} {x}%、{yLabel} {y}%（合計 100%）',
    noscript: 'グラフを操作するには JavaScript を有効にしてください。',
  },
  en: {
    coinFigureLabel: 'Probability line graph for a coin toss',
    coinSvgLabel: 'Line segment showing probabilities of heads and tails. Drag the point or use the slider below.',
    coinXLabel: 'Probability of Heads',
    coinYLabel: 'Probability of Tails',
    coinXShort: 'Heads',
    coinYShort: 'Tails',
    coinCaption: 'Pairs of heads and tails probabilities. Drag the point or move the slider to slide along the segment while keeping the total at 100%.',
    coinPresets: [
      { label: 'Fair (50 / 50)', value: 50 },
      { label: 'Biased (60.8 / 39.2)', value: 60.8 },
      { label: 'Double-tails (0 / 100)', value: 0 },
    ],
    compFigureLabel: 'Comparison of states for a classical bit and a probabilistic bit',
    compSvgLabel: 'Graph comparing the two states of a classical bit with the line segment of a probabilistic bit.',
    compXLabel: 'Probability of 0',
    compYLabel: 'Probability of 1',
    compXShort: '0',
    compYShort: '1',
    compCaption: 'Possible states of a classical bit (two red endpoints) vs. a probabilistic bit (the entire blue line segment).',
    compLegendClassical: 'Classical bit (2 points)',
    compLegendProbabilistic: 'Probabilistic bit (entire segment)',
    compBadgeClassical0: 'Deterministic 0 (same as classical bit)',
    compBadgeClassical1: 'Deterministic 1 (same as classical bit)',
    compBadgeProbabilistic: 'Probabilistic state (between endpoints)',
    compPresets: [
      { label: 'Certain 0', value: 100 },
      { label: '60 / 40', value: 60 },
      { label: '50 / 50', value: 50 },
      { label: 'Certain 1', value: 0 },
    ],
    totalLabel: 'Total',
    sliderAriaCoin: 'Probability of heads (%)',
    sliderAriaComp: 'Probability of 0 (%)',
    valueTemplate: '{xLabel} {x}%, {yLabel} {y}% (total 100%)',
    noscript: 'Enable JavaScript to interact with this graph.',
  },
  'zh-cn': {
    coinFigureLabel: '硬币正面与反面概率折线图',
    coinSvgLabel: '表示正面与反面概率的线段图。拖动圆点或下方滑块即可改变概率。',
    coinXLabel: '出现正面的概率',
    coinYLabel: '出现反面的概率',
    coinXShort: '正面',
    coinYShort: '反面',
    coinCaption: '硬币正面与反面概率的组合。拖动图上的圆点或滑块，即可在保持总和 100% 的前提下沿线段移动。',
    coinPresets: [
      { label: '均匀硬币 (50 / 50)', value: 50 },
      { label: '偏正面 (60.8 / 39.2)', value: 60.8 },
      { label: '两面反面 (0 / 100)', value: 0 },
    ],
    compFigureLabel: '经典比特与概率比特可能状态对比图',
    compSvgLabel: '对比经典比特的两个端点与概率比特整条线段的图示。',
    compXLabel: '出现 0 的概率',
    compYLabel: '出现 1 的概率',
    compXShort: '0',
    compYShort: '1',
    compCaption: '经典比特（两个红色端点）与概率比特（整条蓝色线段）可取状态的对比。',
    compLegendClassical: '经典比特（仅 2 个点）',
    compLegendProbabilistic: '概率比特（整条线段）',
    compBadgeClassical0: '确定态 0（与经典比特相同）',
    compBadgeClassical1: '确定态 1（与经典比特相同）',
    compBadgeProbabilistic: '概率态（概率比特特有）',
    compPresets: [
      { label: '确定 0', value: 100 },
      { label: '60 / 40', value: 60 },
      { label: '50 / 50', value: 50 },
      { label: '确定 1', value: 0 },
    ],
    totalLabel: '合计',
    sliderAriaCoin: '出现正面的概率 (%)',
    sliderAriaComp: '出现 0 的概率 (%)',
    valueTemplate: '{xLabel} {x}%，{yLabel} {y}%（合计 100%）',
    noscript: '请启用 JavaScript 以操作此图。',
  },
}

export const probabilisticBitLabStrings: Record<Locale, ProbabilisticBitLabStrings> = {
  ja: {
    figureLabel: '確率的ビットの測定と反転シミュレータ',
    stateHeading: '測定前の状態（設定した確率）',
    prob0Label: '0 が出る確率',
    prob1Label: '1 が出る確率',
    sliderAria: '0 が出る確率を設定 (%)',
    flipButton: '反転 (NOT)',
    measure1Button: '1 回測定',
    measure10Button: '10 回',
    measure100Button: '100 回',
    resetButton: 'リセット',
    lastOutcomeLabel: '直近の測定結果',
    lastOutcomeEmpty: '—',
    statsHeading: 'これまでの測定結果',
    totalTrialsTemplate: '合計 {n} 回',
    countTemplate: '{count} 回 ({pct}%)',
    theoryMarkerLabel: '設定した確率',
    caption: '1 回測定すると 0 か 1 が 1 つだけ得られます。何度も測定すると、出た割合が設定した確率に近づきます。「反転 (NOT)」で測定前に確率を入れ替える操作も試せます。',
    noscript: '測定シミュレータを操作するには JavaScript を有効にしてください。',
  },
  en: {
    figureLabel: 'Probabilistic bit measurement and NOT flip simulator',
    stateHeading: 'State before measurement (configured probability)',
    prob0Label: 'Probability of 0',
    prob1Label: 'Probability of 1',
    sliderAria: 'Set probability of 0 (%)',
    flipButton: 'Flip (NOT)',
    measure1Button: 'Measure ×1',
    measure10Button: '×10',
    measure100Button: '×100',
    resetButton: 'Reset',
    lastOutcomeLabel: 'Last measurement',
    lastOutcomeEmpty: '—',
    statsHeading: 'Measurement history',
    totalTrialsTemplate: '{n} trials',
    countTemplate: '{count} ({pct}%)',
    theoryMarkerLabel: 'Configured probability',
    caption: 'A single measurement yields only one 0 or 1. Repeating the measurement makes the observed proportions converge toward the configured probability. Try Flip (NOT) to swap the probabilities before measuring.',
    noscript: 'Enable JavaScript to use the measurement simulator.',
  },
  'zh-cn': {
    figureLabel: '概率比特测量与翻转模拟器',
    stateHeading: '测量前的状态（设定概率）',
    prob0Label: '出现 0 的概率',
    prob1Label: '出现 1 的概率',
    sliderAria: '设定出现 0 的概率 (%)',
    flipButton: '翻转 (NOT)',
    measure1Button: '测量 1 次',
    measure10Button: '10 次',
    measure100Button: '100 次',
    resetButton: '重置',
    lastOutcomeLabel: '最近一次测量结果',
    lastOutcomeEmpty: '—',
    statsHeading: '累计测量统计',
    totalTrialsTemplate: '共 {n} 次',
    countTemplate: '{count} 次 ({pct}%)',
    theoryMarkerLabel: '设定概率',
    caption: '单次测量只会得到一个 0 或 1；重复测量多次后，统计比例会逐渐逼近设定的概率。点击“翻转 (NOT)”可体验测量前直接互换概率的操作。',
    noscript: '请启用 JavaScript 以使用测量模拟器。',
  },
}
