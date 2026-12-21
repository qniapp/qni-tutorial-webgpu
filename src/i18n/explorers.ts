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
  compFigureLabel: string
  compSvgLabel: string
  compXLabel: string
  compYLabel: string
  compXShort: string
  compYShort: string
  compCaption: string
  compLegendClassical: string
  compLegendProbabilistic: string
  sliderAriaCoin: string
  sliderAriaComp: string
  valueTemplate: string
  noscript: string
}

export interface ProbabilisticBitLabStrings {
  figureLabel: string
  prob0Label: string
  prob1Label: string
  sliderAria: string
  flipButton: string
  trialsLabel: string
  trialsSliderAria: string
  trialsValueTemplate: string
  countTemplate: string
  theoryMarkerLabel: string
  caption: string
  noscript: string
}

export interface SuperpositionCircleStrings {
  figureLabel: string
  svgLabel: string
  sliderAria: string
  valueTemplate: string
  caption: string
  noscript: string
}

export interface QubitStateStrings {
  probFigureLabel: string
  probSvgLabel: string
  probSliderAria: string
  probCaption: string
  probValueTemplate: string
  ampFigureLabel: string
  ampSvgLabel: string
  ampSliderAria: string
  ampCaption: string
  ampValueTemplate: string
  probPrefix: string
  noscript: string
}

export interface RelativePhaseStrings {
  globalFigureLabel: string
  relativeFigureLabel: string
  globalLabel: string
  globalSliderAria: string
  relativeLabel: string
  relativeSliderAria: string
  diffLabel: string
  noscript: string
}

export interface AmplificationDiagramStrings {
  beforeLabel: string
  afterLabel: string
  caption: string
  circleAriaTemplate: string
}

export interface ComplexArgumentStrings {
  figureLabel: string
  svgLabel: string
  planeTitle: string
  circleTitle: string
  realAxis: string
  imagAxis: string
  ampLabel: string
  argLabel: string
  popupLabel: string
  sliderAria: string
  caption: string
  noscript: string
}

export interface AmplitudeRadiusStrings {
  figureLabel: string
  sliderLabel: string
  sliderAria: string
  refAreaLabel: string
  curAreaLabel: string
  probLabel: string
}

export interface ComplexPlaneStrings {
  svgLabel: string
  realAxis: string
  imagAxis: string
  unitHint: string
  angleLabel: string
  radiusLabel: string
  probLabel: string
}

export interface RyExplorerStrings {
  figureLabel: string
  sliderLabel: string
  probLabel: string
}

export interface PhaseComparisonStrings {
  globalFigureLabel: string
  relativeFigureLabel: string
  globalSliderLabel: string
  relativeSliderLabel: string
  directLabel: string
  afterHLabel: string
  noscript: string
}

export interface LogicIllustrationStrings {
  inputLabel: string
  outputLabel: string
  toggleAndA: string
  toggleAndB: string
  toggleNot: string
}

export interface BasisProjectionStrings {
  ariaLabel: string
  axisNote: string
  basis01: string
  basisPm: string
  angleLabel: string
  comp: string
  sq: string
}

export interface InnerProductStrings {
  svgTitle: string
  reLabel: string
  imLabel: string
  radiusNote: string
  legendFirst: string
  legendSecond: string
  legendSum: string
  probLabel: string
  stateA: string
  stateB: string
  thetaLabel: string
  phiLabel: string
  presets: [string, string, string]
  leftConj: string
  firstTerm: string
  secondTerm: string
  sumTerm: string
  probTerm: string
}

export interface MatrixVectorStrings {
  gateLabel: string
  thetaGateLabel: string
  stateThetaLabel: string
  statePhiLabel: string
  presets: [string, string, string]
  inputTitle: string
  outputTitle: string
  matrixTitle: string
  vectorTitle: string
  rowLabel: string
  row1: string
  row2: string
}

export interface AdjointBuilderStrings {
  gateLabel: string
  stageLabel: string
  stages: [string, string, string]
  stageHeadings: [string, string, string]
  stateThetaLabel: string
  originalHeading: string
  inputTitle: string
  afterUTitle: string
  afterAdjointTitle: string
  productTitle: string
  diffLabel: string
}

export interface UnitaryTesterStrings {
  matrixLabel: string
  angleLabel: string
  inputTitle: string
  outputTitle: string
  unitaryBadge: string
  notUnitaryBadge: string
  hermitianBadge: string
  notHermitianBadge: string
  sumLabel: string
  productLabel: string
}

export interface ObservableExpectationStrings {
  angleLabel: string
  modeZ: string
  modeX: string
  probTitle: string
  meanTitle: string
  descZ: string
  descX: string
  probSuffix: string
  mapPrefix: string
  meanPrefix: string
}

export interface Bb84LabStrings {
  eveOff: string
  eveOn: string
  send8: string
  send1000: string
  rowBit: string
  rowAliceBasis: string
  rowState: string
  rowEve: string
  rowBobBasis: string
  rowBobBit: string
  rowSift: string
  statSifted: string
  statError: string
  statVerdict: string
  verdictSafe: string
  verdictDetected: string
  sampleNote: string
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
    coinCaption: 'コインの表と裏が出る確率の組（合計は常に 100%）。',
    compFigureLabel: '古典ビットと確率的ビットが取りうる状態の比較グラフ',
    compSvgLabel: '古典ビットの 2 点と確率的ビットの線分を比較するグラフ。点または下のスライダーで状態を変えられます。',
    compXLabel: '0 の出る確率',
    compYLabel: '1 の出る確率',
    compXShort: '0',
    compYShort: '1',
    compCaption: '古典ビット（赤い 2 点）と確率的ビット（青い線分）が取りうる状態の比較。',
    compLegendClassical: '古典ビット',
    compLegendProbabilistic: '確率的ビット',
    sliderAriaCoin: '表の出る確率 (%)',
    sliderAriaComp: '0 の出る確率 (%)',
    valueTemplate: '{xLabel} {x}%、{yLabel} {y}%',
    noscript: 'グラフを操作するには JavaScript を有効にしてください。',
  },
  en: {
    coinFigureLabel: 'Probability line graph for a coin toss',
    coinSvgLabel: 'Line segment showing probabilities of heads and tails. Drag the point or use the slider below.',
    coinXLabel: 'Probability of Heads',
    coinYLabel: 'Probability of Tails',
    coinXShort: 'Heads',
    coinYShort: 'Tails',
    coinCaption: 'Pairs of heads and tails probabilities (always summing to 100%).',
    compFigureLabel: 'Comparison of states for a classical bit and a probabilistic bit',
    compSvgLabel: 'Graph comparing the two states of a classical bit with the line segment of a probabilistic bit.',
    compXLabel: 'Probability of 0',
    compYLabel: 'Probability of 1',
    compXShort: '0',
    compYShort: '1',
    compCaption: 'Possible states of a classical bit (two red endpoints) vs. a probabilistic bit (the blue line segment).',
    compLegendClassical: 'Classical bit',
    compLegendProbabilistic: 'Probabilistic bit',
    sliderAriaCoin: 'Probability of heads (%)',
    sliderAriaComp: 'Probability of 0 (%)',
    valueTemplate: '{xLabel} {x}%, {yLabel} {y}%',
    noscript: 'Enable JavaScript to interact with this graph.',
  },
  'zh-cn': {
    coinFigureLabel: '硬币正面与反面概率折线图',
    coinSvgLabel: '表示正面与反面概率的线段图。拖动圆点或下方滑块即可改变概率。',
    coinXLabel: '出现正面的概率',
    coinYLabel: '出现反面的概率',
    coinXShort: '正面',
    coinYShort: '反面',
    coinCaption: '硬币正面与反面概率的组合（总和恒为 100%）。',
    compFigureLabel: '经典比特与概率比特可能状态对比图',
    compSvgLabel: '对比经典比特的两个端点与概率比特整条线段的图示。',
    compXLabel: '出现 0 的概率',
    compYLabel: '出现 1 的概率',
    compXShort: '0',
    compYShort: '1',
    compCaption: '经典比特（两个红色端点）与概率比特（蓝色线段）可取状态的对比。',
    compLegendClassical: '经典比特',
    compLegendProbabilistic: '概率比特',
    sliderAriaCoin: '出现正面的概率 (%)',
    sliderAriaComp: '出现 0 的概率 (%)',
    valueTemplate: '{xLabel} {x}%，{yLabel} {y}%',
    noscript: '请启用 JavaScript 以操作此图。',
  },
}

export const probabilisticBitLabStrings: Record<Locale, ProbabilisticBitLabStrings> = {
  ja: {
    figureLabel: '確率的ビットの測定と反転シミュレータ',
    prob0Label: '0 の確率',
    prob1Label: '1 の確率',
    sliderAria: '0 が出る確率を設定 (%)',
    flipButton: '反転 (NOT)',
    trialsLabel: '測定回数',
    trialsSliderAria: '測定回数 (1 回〜1,000 回)',
    trialsValueTemplate: '{n} 回',
    countTemplate: '{count} 回 ({pct}%)',
    theoryMarkerLabel: '設定した確率',
    caption: '1 回の測定では 0 か 1 が 1 つだけ得られます。測定回数を増やすと、出た割合が設定した確率（黒い縦線）に近づきます。',
    noscript: '測定シミュレータを操作するには JavaScript を有効にしてください。',
  },
  en: {
    figureLabel: 'Probabilistic bit measurement and NOT flip simulator',
    prob0Label: 'P(0)',
    prob1Label: 'P(1)',
    sliderAria: 'Set probability of 0 (%)',
    flipButton: 'Flip (NOT)',
    trialsLabel: 'Measurements',
    trialsSliderAria: 'Number of measurements (1 to 1,000)',
    trialsValueTemplate: '{n}',
    countTemplate: '{count} ({pct}%)',
    theoryMarkerLabel: 'Configured probability',
    caption: 'A single measurement yields only one 0 or 1. Increasing the measurement count makes the proportions converge toward the set probabilities (vertical ticks).',
    noscript: 'Enable JavaScript to use the measurement simulator.',
  },
  'zh-cn': {
    figureLabel: '概率比特测量与翻转模拟器',
    prob0Label: '0 的概率',
    prob1Label: '1 的概率',
    sliderAria: '设定出现 0 的概率 (%)',
    flipButton: '翻转 (NOT)',
    trialsLabel: '测量次数',
    trialsSliderAria: '测量次数（1 次至 1,000 次）',
    trialsValueTemplate: '{n} 次',
    countTemplate: '{count} 次 ({pct}%)',
    theoryMarkerLabel: '设定概率',
    caption: '单次测量只得到一个 0 或 1；随着测量次数增加，统计比例会逐渐逼近设定的概率（黑色竖线）。',
    noscript: '请启用 JavaScript 以使用测量模拟器。',
  },
}

export const superpositionCircleStrings: Record<Locale, SuperpositionCircleStrings> = {
  ja: {
    figureLabel: '重ね合わせ状態の円表示エクスプローラー',
    svgLabel: '|0⟩ と |1⟩ の 2 つの円表示。下のスライダーで確率を変えると内側の円の面積が連動して変わります。',
    sliderAria: '|0⟩ が出る確率 (%)',
    valueTemplate: '|0⟩ {p0}%、|1⟩ {p1}%',
    caption: 'スライダーを動かすと、合計 100% を保ったまま 2 つの内側の円の面積が連動して変わります。',
    noscript: '円表示を操作するには JavaScript を有効にしてください。',
  },
  en: {
    figureLabel: 'Superposition circle notation explorer',
    svgLabel: 'Two circles representing |0⟩ and |1⟩. Move the slider below to change their probabilities and inner circle areas.',
    sliderAria: 'Probability of |0⟩ (%)',
    valueTemplate: '|0⟩ {p0}%, |1⟩ {p1}%',
    caption: 'Move the slider to see both inner circle areas change together while their probabilities always sum to 100%.',
    noscript: 'Enable JavaScript to interact with the circle explorer.',
  },
  'zh-cn': {
    figureLabel: '叠加态圆圈表示浏览器',
    svgLabel: '表示 |0⟩ 与 |1⟩ 的两个圆圈。拖动下方滑块可联动改变两个内圆的面积。',
    sliderAria: '出现 |0⟩ 的概率 (%)',
    valueTemplate: '|0⟩ {p0}%，|1⟩ {p1}%',
    caption: '拖动滑块时，两个内圆的面积会同步变化，概率之和始终保持 100%。',
    noscript: '请启用 JavaScript 以操作此图。',
  },
}

export const qubitStateStrings: Record<Locale, QubitStateStrings> = {
  ja: {
    probFigureLabel: '確率的ビットの状態線分グラフ',
    probSvgLabel: '確率 p0 と p1 の関係 p0 + p1 = 1 を表す 45 度の線分。ドラッグまたは矢印キーで動かせます。',
    probSliderAria: '確率 p0 (0〜1)',
    probCaption: '確率的ビットの状態は p0 + p1 = 1（0 ≤ p0, p1 ≤ 1）を満たす線分上の点で表せます。',
    probValueTemplate: 'p0 = {p0}、p1 = {p1}',
    ampFigureLabel: '実数振幅の単位円グラフ',
    ampSvgLabel: '実数振幅 a0 と a1 の関係 a0² + a1² = 1 を表す半径 1 の円。ドラッグまたは矢印キーで動かせます。',
    ampSliderAria: '単位円上の角度 (-180°〜180°)',
    ampCaption: '実数の振幅 (a0, a1) は半径 1 の円上を動きます。負の値になっても 2 乗した確率は 0 以上になります。',
    ampValueTemplate: 'a0 = {a0} (確率 {p0})、a1 = {a1} (確率 {p1})',
    probPrefix: '確率',
    noscript: 'グラフを操作するには JavaScript を有効にしてください。',
  },
  en: {
    probFigureLabel: 'Probabilistic bit state segment graph',
    probSvgLabel: '45-degree segment showing p0 + p1 = 1. Drag or use arrow keys to move the point.',
    probSliderAria: 'Probability p0 (0 to 1)',
    probCaption: 'Probabilistic bit states lie on the line segment p0 + p1 = 1 (0 ≤ p0, p1 ≤ 1).',
    probValueTemplate: 'p0 = {p0}, p1 = {p1}',
    ampFigureLabel: 'Real amplitude unit circle graph',
    ampSvgLabel: 'Unit circle showing a0² + a1² = 1. Drag or use arrow keys to move around the circle.',
    ampSliderAria: 'Angle on the unit circle (-180° to 180°)',
    ampCaption: 'Real amplitudes (a0, a1) trace the unit circle. Even negative amplitudes square to non-negative probabilities.',
    ampValueTemplate: 'a0 = {a0} (prob {p0}), a1 = {a1} (prob {p1})',
    probPrefix: 'prob',
    noscript: 'Enable JavaScript to interact with this graph.',
  },
  'zh-cn': {
    probFigureLabel: '概率比特状态线段图',
    probSvgLabel: '表示 p0 + p1 = 1 的 45 度线段。可拖动或用方向键移动圆点。',
    probSliderAria: '概率 p0（0 到 1）',
    probCaption: '概率比特的状态位于满足 p0 + p1 = 1（0 ≤ p0, p1 ≤ 1）的线段上。',
    probValueTemplate: 'p0 = {p0}，p1 = {p1}',
    ampFigureLabel: '实数振幅单位圆图',
    ampSvgLabel: '表示 a0² + a1² = 1 的单位圆。可拖动或用方向键沿圆周移动。',
    ampSliderAria: '单位圆上的角度（-180° 到 180°）',
    ampCaption: '实数振幅 (a0, a1) 位于半径为 1 的单位圆上。即使振幅为负，平方后的概率依然非负。',
    ampValueTemplate: 'a0 = {a0}（概率 {p0}），a1 = {a1}（概率 {p1}）',
    probPrefix: '概率',
    noscript: '请启用 JavaScript 以操作此图。',
  },
}

export const relativePhaseStrings: Record<Locale, RelativePhaseStrings> = {
  ja: {
    globalFigureLabel: '全体位相の体験図',
    relativeFigureLabel: '相対位相の体験図',
    globalLabel: '全体位相',
    globalSliderAria: '全体位相 (-180°〜180°)',
    relativeLabel: '相対位相',
    relativeSliderAria: '相対位相 (-180°〜180°)',
    diffLabel: '位相差',
    noscript: '位相を操作するには JavaScript を有効にしてください。',
  },
  en: {
    globalFigureLabel: 'Global phase explorer',
    relativeFigureLabel: 'Relative phase explorer',
    globalLabel: 'Global phase',
    globalSliderAria: 'Global phase (-180° to 180°)',
    relativeLabel: 'Relative phase',
    relativeSliderAria: 'Relative phase (-180° to 180°)',
    diffLabel: 'Difference',
    noscript: 'Enable JavaScript to interact with this explorer.',
  },
  'zh-cn': {
    globalFigureLabel: '全局相位浏览器',
    relativeFigureLabel: '相对相位浏览器',
    globalLabel: '全局相位',
    globalSliderAria: '全局相位（-180° 到 180°）',
    relativeLabel: '相对相位',
    relativeSliderAria: '相对相位（-180° 到 180°）',
    diffLabel: '相位差',
    noscript: '请启用 JavaScript 以操作此图。',
  },
}

export const amplificationDiagramStrings: Record<Locale, AmplificationDiagramStrings> = {
  ja: {
    beforeLabel: '180° 反転でマーク（各 6.25%）',
    afterLabel: '振幅増幅を 3 回繰り返した後（約 96%）',
    caption: '任意の円をクリックすると、マークする位置を切り替えられます。',
    circleAriaTemplate: '状態 {i} をマークする',
  },
  en: {
    beforeLabel: 'Marked with a 180° phase flip (6.25% each)',
    afterLabel: 'After 3 amplification iterations (~96%)',
    caption: 'Click any circle to switch which item is marked.',
    circleAriaTemplate: 'Mark state {i}',
  },
  'zh-cn': {
    beforeLabel: '相位反转 180° 标记后（各 6.25%）',
    afterLabel: '振幅放大 3 次后（约 96%）',
    caption: '点击任意圆圈即可切换被标记的位置。',
    circleAriaTemplate: '标记状态 {i}',
  },
}

export const complexArgumentStrings: Record<Locale, ComplexArgumentStrings> = {
  ja: {
    figureLabel: '複素平面の偏角と Qni 円表示の対応',
    svgLabel: '複素平面上の点 (a, b) と偏角。ドラッグまたはスライダーで 0°〜360° を動かせます。',
    planeTitle: '複素平面（0° = 右）',
    circleTitle: 'Qni の円表示（0° = 真上）',
    realAxis: 'a（実部）',
    imagAxis: 'b（虚部）',
    ampLabel: '振幅',
    argLabel: '偏角 (0〜2π)',
    popupLabel: 'Qni 表示',
    sliderAria: '偏角 (-180°〜180°)',
    caption: '複素平面では右向き（正の実軸）が 0°、Qni の円表示では真上（12 時）が 0° です。どちらも反時計回りに同じ角度だけ回転します。',
    noscript: '偏角を操作するには JavaScript を有効にしてください。',
  },
  en: {
    figureLabel: 'Complex argument and Qni circle notation correspondence',
    svgLabel: 'Point (a, b) and argument on the complex plane. Drag or move the slider across all four quadrants.',
    planeTitle: 'Complex plane (0° = right)',
    circleTitle: 'Qni circle (0° = top)',
    realAxis: 'a (Re)',
    imagAxis: 'b (Im)',
    ampLabel: 'Amplitude',
    argLabel: 'Argument (0–2π)',
    popupLabel: 'Qni popup',
    sliderAria: 'Argument (-180° to 180°)',
    caption: 'The complex plane starts 0° to the right, while Qni circles start 0° at the top (12 o’clock); both rotate counterclockwise by the same angle.',
    noscript: 'Enable JavaScript to interact with this diagram.',
  },
  'zh-cn': {
    figureLabel: '复平面辐角与 Qni 圆圈表示的对应关系',
    svgLabel: '复平面上的点 (a, b) 及其辐角。可拖动圆点或滑块在四个象限中旋转。',
    planeTitle: '复平面（0° = 右）',
    circleTitle: 'Qni 圆圈（0° = 正上）',
    realAxis: 'a（实部）',
    imagAxis: 'b（虚部）',
    ampLabel: '振幅',
    argLabel: '辐角 (0–2π)',
    popupLabel: 'Qni 显示',
    sliderAria: '辐角（-180° 到 180°）',
    caption: '复平面以向右（正实轴）为 0°，Qni 圆圈表示以正上方（12 点方向）为 0°，两者均按逆时针方向旋转相同角度。',
    noscript: '请启用 JavaScript 以操作此图。',
  },
}

export const amplitudeRadiusStrings: Record<Locale, AmplitudeRadiusStrings> = {
  ja: {
    figureLabel: '振幅の半径と面積（確率）の関係',
    sliderLabel: '半径 r（|1⟩ の振幅の大きさ）',
    sliderAria: '|1⟩ の半径 r (0〜1)',
    refAreaLabel: '基準 r = 1',
    curAreaLabel: '現在の r',
    probLabel: '確率',
  },
  en: {
    figureLabel: 'Amplitude radius and area (probability)',
    sliderLabel: 'Radius r (|1⟩ amplitude magnitude)',
    sliderAria: 'Radius r of |1⟩ (0 to 1)',
    refAreaLabel: 'Reference r = 1',
    curAreaLabel: 'Current r',
    probLabel: 'Prob',
  },
  'zh-cn': {
    figureLabel: '振幅半径与面积（概率）的关系',
    sliderLabel: '半径 r（|1⟩ 的振幅大小）',
    sliderAria: '|1⟩ 的半径 r（0 到 1）',
    refAreaLabel: '基准 r = 1',
    curAreaLabel: '当前 r',
    probLabel: '概率',
  },
}

export const complexPlaneStrings: Record<Locale, ComplexPlaneStrings> = {
  ja: {
    svgLabel: '複素平面。横が実部 a、縦が虚部 b。偏角と長さのスライダーで振幅と確率を調べます。',
    realAxis: '実部 a',
    imagAxis: '虚部 b',
    unitHint: '外側の円は長さ 1（確率 100%）',
    angleLabel: '偏角',
    radiusLabel: '長さ |a+bi|',
    probLabel: '確率 |a+bi|²',
  },
  en: {
    svgLabel: 'Complex plane with real axis a and imaginary axis b. Adjust argument and length sliders.',
    realAxis: 'Real a',
    imagAxis: 'Imag b',
    unitHint: 'Outer circle: length 1 (100% probability)',
    angleLabel: 'Argument',
    radiusLabel: 'Length |a+bi|',
    probLabel: 'Prob |a+bi|²',
  },
  'zh-cn': {
    svgLabel: '复平面，横轴为实部 a，纵轴为虚部 b。拖动辐角和长度滑块观察振幅与概率。',
    realAxis: '实部 a',
    imagAxis: '虚部 b',
    unitHint: '外圆长度为 1（概率 100%）',
    angleLabel: '辐角',
    radiusLabel: '长度 |a+bi|',
    probLabel: '概率 |a+bi|²',
  },
}

export const ryExplorerStrings: Record<Locale, RyExplorerStrings> = {
  ja: {
    figureLabel: 'Ry ゲートの回転角 θ と確率の変化',
    sliderLabel: '回転角 θ（0〜π）',
    probLabel: '確率',
  },
  en: {
    figureLabel: 'Ry rotation angle θ and measurement probabilities',
    sliderLabel: 'Rotation angle θ (0 to π)',
    probLabel: 'Prob',
  },
  'zh-cn': {
    figureLabel: 'Ry 门旋转角 θ 与测量概率变化',
    sliderLabel: '旋转角 θ（0 到 π）',
    probLabel: '概率',
  },
}

export const phaseComparisonStrings: Record<Locale, PhaseComparisonStrings> = {
  ja: {
    globalFigureLabel: '全体位相と測定確率の比較',
    relativeFigureLabel: '相対位相と測定確率の比較',
    globalSliderLabel: '全体位相 φ',
    relativeSliderLabel: '相対位相 φ',
    directLabel: 'H の前（そのまま）',
    afterHLabel: 'H の後',
    noscript: '位相の比較図を操作するには JavaScript を有効にしてください。',
  },
  en: {
    globalFigureLabel: 'Global phase and measurement probability comparison',
    relativeFigureLabel: 'Relative phase and measurement probability comparison',
    globalSliderLabel: 'Global phase φ',
    relativeSliderLabel: 'Relative phase φ',
    directLabel: 'Before H',
    afterHLabel: 'After H',
    noscript: 'Enable JavaScript to interact with this comparison.',
  },
  'zh-cn': {
    globalFigureLabel: '全局相位与测量概率比较',
    relativeFigureLabel: '相对相位与测量概率比较',
    globalSliderLabel: '全局相位 φ',
    relativeSliderLabel: '相对相位 φ',
    directLabel: 'H 之前',
    afterHLabel: 'H 之后',
    noscript: '请启用 JavaScript 以操作此对比图。',
  },
}

export const logicIllustrationStrings: Record<Locale, LogicIllustrationStrings> = {
  ja: {
    inputLabel: '入力',
    outputLabel: '出力',
    toggleAndA: 'AND の入力 A を切り替え',
    toggleAndB: 'AND の入力 B を切り替え',
    toggleNot: 'NOT の入力を切り替え',
  },
  en: {
    inputLabel: 'Input',
    outputLabel: 'Output',
    toggleAndA: 'Toggle AND input A',
    toggleAndB: 'Toggle AND input B',
    toggleNot: 'Toggle NOT input',
  },
  'zh-cn': {
    inputLabel: '输入',
    outputLabel: '输出',
    toggleAndA: '切换 AND 输入 A',
    toggleAndB: '切换 AND 输入 B',
    toggleNot: '切换 NOT 输入',
  },
}

export const basisProjectionStrings: Record<Locale, BasisProjectionStrings> = {
  ja: {
    ariaLabel: '実数振幅の状態ベクトルと 2 組の基底への射影',
    axisNote: '横が |0⟩、縦が |1⟩ の振幅',
    basis01: '0/1 基底（Z 基底）',
    basisPm: '+/− 基底（X 基底）',
    angleLabel: '矢印の角度 t',
    comp: '成分',
    sq: '2 乗',
  },
  en: {
    ariaLabel: 'Real-amplitude state vector and its projections onto two bases',
    axisNote: 'Horizontal: |0⟩ amplitude, Vertical: |1⟩ amplitude',
    basis01: '0/1 basis (Z basis)',
    basisPm: '+/− basis (X basis)',
    angleLabel: 'Vector angle t',
    comp: 'component',
    sq: 'squared',
  },
  'zh-cn': {
    ariaLabel: '实数振幅状态向量及其在两组基上的投影',
    axisNote: '横轴为 |0⟩ 振幅，纵轴为 |1⟩ 振幅',
    basis01: '0/1 基（Z 基）',
    basisPm: '+/− 基（X 基）',
    angleLabel: '箭头角度 t',
    comp: '分量',
    sq: '平方',
  },
}

export const innerProductStrings: Record<Locale, InnerProductStrings> = {
  ja: {
    svgTitle: '内積の複素平面',
    reLabel: '実部',
    imLabel: '虚部',
    radiusNote: '単位円（半径 1）',
    legendFirst: '第 1 項 ā₀b₀',
    legendSecond: '第 2 項 ā₁b₁',
    legendSum: '和 ⟨a|b⟩',
    probLabel: '確率 |⟨a|b⟩|²',
    stateA: '左の状態 a',
    stateB: '右の状態 b',
    thetaLabel: '角度 θ',
    phiLabel: '相対位相 φ',
    presets: ['どちらも |+⟩', '同じ状態（φ = 90°）', '直交（|+⟩ と |−⟩）'],
    leftConj: '左の共役',
    firstTerm: '第 1 項',
    secondTerm: '第 2 項',
    sumTerm: '和',
    probTerm: '確率',
  },
  en: {
    svgTitle: 'Complex plane for the inner product',
    reLabel: 'Re',
    imLabel: 'Im',
    radiusNote: 'Unit circle (radius 1)',
    legendFirst: 'Term 1: ā₀b₀',
    legendSecond: 'Term 2: ā₁b₁',
    legendSum: 'Sum: ⟨a|b⟩',
    probLabel: 'Probability |⟨a|b⟩|²',
    stateA: 'Left state a',
    stateB: 'Right state b',
    thetaLabel: 'Angle θ',
    phiLabel: 'Relative phase φ',
    presets: ['Both |+⟩', 'Same state (φ = 90°)', 'Orthogonal (|+⟩ & |−⟩)'],
    leftConj: 'Left conjugate',
    firstTerm: 'Term 1',
    secondTerm: 'Term 2',
    sumTerm: 'Sum',
    probTerm: 'Probability',
  },
  'zh-cn': {
    svgTitle: '内积的复平面',
    reLabel: '实部',
    imLabel: '虚部',
    radiusNote: '单位圆（半径 1）',
    legendFirst: '第 1 项 ā₀b₀',
    legendSecond: '第 2 项 ā₁b₁',
    legendSum: '和 ⟨a|b⟩',
    probLabel: '概率 |⟨a|b⟩|²',
    stateA: '左侧状态 a',
    stateB: '右侧状态 b',
    thetaLabel: '角度 θ',
    phiLabel: '相对相位 φ',
    presets: ['均为 |+⟩', '相同状态（φ = 90°）', '正交（|+⟩ 与 |−⟩）'],
    leftConj: '左侧共轭',
    firstTerm: '第 1 项',
    secondTerm: '第 2 项',
    sumTerm: '和',
    probTerm: '概率',
  },
}

export const matrixVectorStrings: Record<Locale, MatrixVectorStrings> = {
  ja: {
    gateLabel: 'ゲート',
    thetaGateLabel: 'Ry の回転角',
    stateThetaLabel: '入力の角度 θ',
    statePhiLabel: '入力の相対位相 φ',
    presets: ['一般の重ね合わせ', '|0⟩', '|1⟩'],
    inputTitle: '入力',
    outputTitle: 'ゲート適用後',
    matrixTitle: '行列',
    vectorTitle: '入力ベクトル',
    rowLabel: '注目する行',
    row1: '1 行目（α′）',
    row2: '2 行目（β′）',
  },
  en: {
    gateLabel: 'Gate',
    thetaGateLabel: 'Ry rotation angle',
    stateThetaLabel: 'Input angle θ',
    statePhiLabel: 'Input relative phase φ',
    presets: ['Superposition', '|0⟩', '|1⟩'],
    inputTitle: 'Input',
    outputTitle: 'After gate',
    matrixTitle: 'Matrix',
    vectorTitle: 'Input vector',
    rowLabel: 'Highlight row',
    row1: 'Row 1 (α′)',
    row2: 'Row 2 (β′)',
  },
  'zh-cn': {
    gateLabel: '量子门',
    thetaGateLabel: 'Ry 旋转角',
    stateThetaLabel: '输入角度 θ',
    statePhiLabel: '输入相对相位 φ',
    presets: ['一般叠加态', '|0⟩', '|1⟩'],
    inputTitle: '输入',
    outputTitle: '施加门之后',
    matrixTitle: '矩阵',
    vectorTitle: '输入向量',
    rowLabel: '关注行',
    row1: '第 1 行（α′）',
    row2: '第 2 行（β′）',
  },
}

export const adjointBuilderStrings: Record<Locale, AdjointBuilderStrings> = {
  ja: {
    gateLabel: 'ユニタリ行列 U',
    stageLabel: '随伴を作る手順',
    stages: ['1. 元の U', '2. 転置 Uᵀ', '3. 共役転置 U†'],
    stageHeadings: ['元の U', '転置後 Uᵀ', '完成 U†'],
    stateThetaLabel: '入力の角度 θ（φ = 60°）',
    originalHeading: '元の U',
    inputTitle: '入力',
    afterUTitle: 'U 適用後',
    afterAdjointTitle: 'さらに U† 適用後',
    productTitle: 'U†U（単位行列 I に一致）',
    diffLabel: '入力との差',
  },
  en: {
    gateLabel: 'Unitary matrix U',
    stageLabel: 'Build the adjoint',
    stages: ['1. Original U', '2. Transpose Uᵀ', '3. Adjoint U†'],
    stageHeadings: ['Original U', 'Transposed Uᵀ', 'Adjoint U†'],
    stateThetaLabel: 'Input angle θ (φ = 60°)',
    originalHeading: 'Original U',
    inputTitle: 'Input',
    afterUTitle: 'After U',
    afterAdjointTitle: 'Then after U†',
    productTitle: 'U†U (equals identity I)',
    diffLabel: 'Difference from input',
  },
  'zh-cn': {
    gateLabel: '幺正矩阵 U',
    stageLabel: '构造伴随步骤',
    stages: ['1. 原始 U', '2. 转置 Uᵀ', '3. 共轭转置 U†'],
    stageHeadings: ['原始 U', '转置后 Uᵀ', '完成 U†'],
    stateThetaLabel: '输入角度 θ（φ = 60°）',
    originalHeading: '原始 U',
    inputTitle: '输入',
    afterUTitle: '施加 U 后',
    afterAdjointTitle: '再施加 U† 后',
    productTitle: 'U†U（等于单位矩阵 I）',
    diffLabel: '与输入的误差',
  },
}

export const unitaryTesterStrings: Record<Locale, UnitaryTesterStrings> = {
  ja: {
    matrixLabel: '試す行列 A',
    angleLabel: '入力の角度 t',
    inputTitle: '入力ベクトル',
    outputTitle: '出力 A|ψ⟩',
    unitaryBadge: 'ユニタリ（A†A = I）',
    notUnitaryBadge: '非ユニタリ（A†A ≠ I）',
    hermitianBadge: 'エルミート（A† = A）',
    notHermitianBadge: '非エルミート（A† ≠ A）',
    sumLabel: '出力の |α′|² + |β′|²',
    productLabel: 'A†A',
  },
  en: {
    matrixLabel: 'Matrix A',
    angleLabel: 'Input angle t',
    inputTitle: 'Input vector',
    outputTitle: 'Output A|ψ⟩',
    unitaryBadge: 'Unitary (A†A = I)',
    notUnitaryBadge: 'Not unitary (A†A ≠ I)',
    hermitianBadge: 'Hermitian (A† = A)',
    notHermitianBadge: 'Not Hermitian (A† ≠ A)',
    sumLabel: 'Output |α′|² + |β′|²',
    productLabel: 'A†A',
  },
  'zh-cn': {
    matrixLabel: '测试矩阵 A',
    angleLabel: '输入角度 t',
    inputTitle: '输入向量',
    outputTitle: '输出 A|ψ⟩',
    unitaryBadge: '幺正（A†A = I）',
    notUnitaryBadge: '非幺正（A†A ≠ I）',
    hermitianBadge: '厄米（A† = A）',
    notHermitianBadge: '非厄米（A† ≠ A）',
    sumLabel: '输出的 |α′|² + |β′|²',
    productLabel: 'A†A',
  },
}

export const observableExpectationStrings: Record<Locale, ObservableExpectationStrings> = {
  ja: {
    angleLabel: '状態の角度 θ（Ry(θ)|0⟩）',
    modeZ: 'Z を測る',
    modeX: 'X を測る（H の後）',
    probTitle: '測定確率',
    meanTitle: '期待値（平均）',
    descZ: 'そのまま 0/1（Z 基底）で測定',
    descX: 'H を掛けてから 0/1 測定（+/− 基底）',
    probSuffix: 'の確率',
    mapPrefix: '固有値',
    meanPrefix: '期待値',
  },
  en: {
    angleLabel: 'State angle θ (Ry(θ)|0⟩)',
    modeZ: 'Measure Z',
    modeX: 'Measure X (after H)',
    probTitle: 'Measurement probabilities',
    meanTitle: 'Expectation value (average)',
    descZ: 'Measure directly in 0/1 (Z basis)',
    descX: 'Apply H then measure 0/1 (+/− basis)',
    probSuffix: 'probability',
    mapPrefix: 'Eigenvalues',
    meanPrefix: 'Expectation',
  },
  'zh-cn': {
    angleLabel: '状态角度 θ（Ry(θ)|0⟩）',
    modeZ: '测量 Z',
    modeX: '测量 X（施加 H 后）',
    probTitle: '测量概率',
    meanTitle: '期望值（平均值）',
    descZ: '直接按 0/1（Z 基）测量',
    descX: '先施加 H 再按 0/1 测量（+/− 基）',
    probSuffix: '的概率',
    mapPrefix: '特征值',
    meanPrefix: '期望值',
  },
}

export const bb84LabStrings: Record<Locale, Bb84LabStrings> = {
  ja: {
    eveOff: 'イブなし',
    eveOn: 'イブあり（Z 基底）',
    send8: '8 ビット送る',
    send1000: '1,000 ビット一括',
    rowBit: 'アリス送信',
    rowAliceBasis: 'アリス基底',
    rowState: '送信状態',
    rowEve: 'イブ測定',
    rowBobBasis: 'ボブ基底',
    rowBobBit: 'ボブ測定',
    rowSift: '照合結果',
    statSifted: '基底一致',
    statError: '不一致（誤り率）',
    statVerdict: '判定',
    verdictSafe: '一致（盗聴なし）',
    verdictDetected: '不一致あり（盗聴検出）',
    sampleNote: '※ 上の表は先頭 8 ビットを表示しています（集計は全 1,000 ビット）。',
  },
  en: {
    eveOff: 'No Eve',
    eveOn: 'Eve (Z basis)',
    send8: 'Send 8 bits',
    send1000: 'Send 1,000 bits',
    rowBit: 'Alice bit',
    rowAliceBasis: 'Alice basis',
    rowState: 'Sent state',
    rowEve: 'Eve meas.',
    rowBobBasis: 'Bob basis',
    rowBobBit: 'Bob meas.',
    rowSift: 'Sift / check',
    statSifted: 'Matching bases',
    statError: 'Mismatches (QBER)',
    statVerdict: 'Result',
    verdictSafe: 'Match (no Eve)',
    verdictDetected: 'Mismatch (Eve detected)',
    sampleNote: 'Showing the first 8 bits above; stats cover all 1,000 bits.',
  },
  'zh-cn': {
    eveOff: '无伊芙',
    eveOn: '有伊芙（Z 基）',
    send8: '发送 8 比特',
    send1000: '批量发送 1,000 比特',
    rowBit: '爱丽丝比特',
    rowAliceBasis: '爱丽丝基',
    rowState: '发送态',
    rowEve: '伊芙测量',
    rowBobBasis: '鲍勃基',
    rowBobBit: '鲍勃测量',
    rowSift: '比对结果',
    statSifted: '基一致',
    statError: '不一致（误码率）',
    statVerdict: '判定',
    verdictSafe: '一致（无窃听）',
    verdictDetected: '发现不一致（检测到窃听）',
    sampleNote: '上表展示前 8 比特，下方统计涵盖全部 1,000 比特。',
  },
}

export interface InterferenceCompareStrings {
  modeAria: string
  coinBtn: string
  hBtn: string
  svgAria: string
  startLabel: string
  step1Coin: string
  step2Coin: string
  step1H: string
  step2H: string
  coinZeroSum: string
  coinOneSum: string
  hZeroSum: string
  hOneSum: string
  reinforce: string
  cancel: string
  coinCaption: string
  hCaption: string
}

export const interferenceCompareStrings: Record<Locale, InterferenceCompareStrings> = {
  ja: {
    modeAria: '比較モードの切り替え',
    coinBtn: 'コインを 2 回',
    hBtn: 'H ゲートを 2 回',
    svgAria: 'コイン 2 回と H ゲート 2 回の経路比較図',
    startLabel: '開始',
    step1Coin: '1 回目',
    step2Coin: '2 回目',
    step1H: '1 回目の H',
    step2H: '2 回目の H',
    coinZeroSum: '25% + 25% = 50%',
    coinOneSum: '25% + 25% = 50%',
    hZeroSum: '(+½) + (+½) = +1 → 100%',
    hOneSum: '(+½) + (−½) = 0 → 0%',
    reinforce: '強め合い',
    cancel: '打ち消し合い',
    coinCaption: '確率は常にプラスなので足し算しか起きず、2 回投げても 50% / 50% のままです。',
    hCaption: '振幅には向き（符号）があるため、|0⟩ の経路は強め合って 100%、|1⟩ の経路は打ち消し合って 0% になります。',
  },
  en: {
    modeAria: 'Switch comparison mode',
    coinBtn: 'Coin × 2',
    hBtn: 'H gate × 2',
    svgAria: 'Two-path comparison between two coin flips and two H gates',
    startLabel: 'Start',
    step1Coin: 'Flip 1',
    step2Coin: 'Flip 2',
    step1H: '1st H',
    step2H: '2nd H',
    coinZeroSum: '25% + 25% = 50%',
    coinOneSum: '25% + 25% = 50%',
    hZeroSum: '(+½) + (+½) = +1 → 100%',
    hOneSum: '(+½) + (−½) = 0 → 0%',
    reinforce: 'Constructive',
    cancel: 'Destructive',
    coinCaption: 'Probabilities are always non-negative, so paths only add up and stay 50% / 50%.',
    hCaption: 'Amplitudes have direction (sign): paths to |0⟩ reinforce to 100%, while paths to |1⟩ cancel out to 0%.',
  },
  'zh-cn': {
    modeAria: '切换对比模式',
    coinBtn: '抛两次硬币',
    hBtn: '两次 H 门',
    svgAria: '抛两次硬币与两次 H 门的路径对比图',
    startLabel: '起点',
    step1Coin: '第 1 次',
    step2Coin: '第 2 次',
    step1H: '第 1 个 H',
    step2H: '第 2 个 H',
    coinZeroSum: '25% + 25% = 50%',
    coinOneSum: '25% + 25% = 50%',
    hZeroSum: '(+½) + (+½) = +1 → 100%',
    hOneSum: '(+½) + (−½) = 0 → 0%',
    reinforce: '相长干涉',
    cancel: '相消干涉',
    coinCaption: '概率始终为非负数，只能相加，因此抛两次后依然是 50% / 50%。',
    hCaption: '振幅带有方向（正负号）：通往 |0⟩ 的路径相长得到 100%，通往 |1⟩ 的路径相消变为 0%。',
  },
}

export interface UncertaintyTradeoffStrings {
  angleLabel: string
  zSpreadLabel: string
  xSpreadLabel: string
  captionZ: string
  captionX: string
  captionMid: string
}

export const uncertaintyTradeoffStrings: Record<Locale, UncertaintyTradeoffStrings> = {
  ja: {
    angleLabel: '状態の角度 θ（0° = |0⟩、90° = |+⟩、180° = |1⟩）',
    zSpreadLabel: 'Z 測定（|0⟩/|1⟩）のばらつき ΔZ',
    xSpreadLabel: 'X 測定（|+⟩/|−⟩）のばらつき ΔX',
    captionZ: 'Z 測定はほぼ確定（ばらつき 0）ですが、そのぶん X 測定のばらつきが最大（50%/50%）になります。',
    captionX: 'X 測定はほぼ確定（ばらつき 0）ですが、そのぶん Z 測定のばらつきが最大（50%/50%）になります。',
    captionMid: 'Z と X の両方を同時に 0 へ絞ることはできません。片方を確定させるほど、もう片方が大きくばらつきます。',
  },
  en: {
    angleLabel: 'State angle θ (0° = |0⟩, 90° = |+⟩, 180° = |1⟩)',
    zSpreadLabel: 'Z-basis (|0⟩/|1⟩) spread ΔZ',
    xSpreadLabel: 'X-basis (|+⟩/|−⟩) spread ΔX',
    captionZ: 'Z measurement is nearly certain (spread ≈ 0), forcing X measurement to be maximally uncertain (50/50).',
    captionX: 'X measurement is nearly certain (spread ≈ 0), forcing Z measurement to be maximally uncertain (50/50).',
    captionMid: 'You cannot make both spreads zero at once: sharpening one measurement always widens the other.',
  },
  'zh-cn': {
    angleLabel: '量子态角度 θ（0° = |0⟩，90° = |+⟩，180° = |1⟩）',
    zSpreadLabel: 'Z 基（|0⟩/|1⟩）测量离散度 ΔZ',
    xSpreadLabel: 'X 基（|+⟩/|−⟩）测量离散度 ΔX',
    captionZ: 'Z 基测量几乎确定（离散度 ≈ 0），但 X 基测量的不确定性达到最大（50% / 50%）。',
    captionX: 'X 基测量几乎确定（离散度 ≈ 0），但 Z 基测量的不确定性达到最大（50% / 50%）。',
    captionMid: '无法同时把两者的离散度压到 0：一方越确定，另一方的波动就越大。',
  },
}
