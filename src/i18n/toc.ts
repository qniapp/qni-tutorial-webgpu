import { toc, type TocChapter } from '../data/toc'
import { defaultLocale, isLocalePageAvailable, type Locale } from './locales'

const localizedChapters: Record<Exclude<Locale, 'ja'>, TocChapter[]> = {
  en: [
    {
      title: 'Introduction',
      pages: [
        { title: 'Getting Started', slug: '' },
        { title: 'What is a QPU?', slug: 'qpu' },
        { title: 'What Are QPUs Good At?', slug: 'what_qpu_do_faster' },
        { title: 'Quantum Circuits', slug: 'quantum_circuit' },
        { title: 'Getting Started with Qni', slug: 'qni_intro' },
      ],
    },
    {
      title: 'Qubits',
      pages: [
        { title: 'Probabilistic Bits', slug: 'p_bit' },
        { title: 'Superposition', slug: 'superposition' },
        { title: 'Qubits', slug: 'qubit' },
        { title: 'Phase', slug: 'phase' },
        { title: 'State Vector Notation', slug: 'circle_notation' },
      ],
    },
    {
      title: 'QPU Operations 1',
      pages: [
        { title: 'CPU vs. QPU Operations', slug: 'cpu_vs_qpu_operations' },
        { title: 'X Gate (Quantum NOT)', slug: 'x_gate' },
        { title: 'H Gate', slug: 'h_gate' },
        { title: 'Quantum Interference', slug: 'quantum_interference' },
        { title: 'PHASE Gate', slug: 'phase_gate' },
        { title: 'WRITE Operation', slug: 'write_operation' },
        { title: 'MEASUREMENT Operation', slug: 'measurement_operation' },
        { title: 'CLONE Operation!?', slug: 'no_cloning_theorem' },
        { title: 'Combining Gates', slug: 'gate_combination' },
      ],
    },
    {
      title: '1-Qubit Math',
      pages: [
        { title: 'Amplitude Magnitude and Probability', slug: 'amplitude_probability' },
        { title: 'Global and Relative Phase', slug: 'global_relative_phase' },
        { title: 'Bases and Inner Products', slug: 'basis_inner_product' },
        { title: 'Matrices and Adjoints', slug: 'matrix_adjoint' },
        { title: 'Unitaries and Observables', slug: 'unitary_observable' },
        { title: 'Non-Commutativity and Uncertainty', slug: 'uncertainty_principle' },
      ],
    },
    {
      title: 'Quantum Cryptography',
      pages: [
        { title: 'Quantum Key Distribution', slug: 'quantum_key_distribution' },
        { title: 'BB84 Protocol', slug: 'bb84_protocol' },
        { title: 'BB84 Circuit', slug: 'bb84_circuit' },
      ],
    },
    {
      title: 'Multiple Qubits',
      pages: [
        { title: 'State Vector Notation', slug: 'multi_qubit_circle_notation' },
        { title: 'Superposition', slug: 'multi_qubit_superposition' },
        { title: 'Multi-Qubit Operations', slug: 'multi_qubit_operation' },
        { title: 'Operation Pairs', slug: 'operator_pair' },
        { title: 'Random Byte Generator', slug: 'random_byte_generator' },
        { title: 'PHASE Gate', slug: 'multi_qubit_phase_gate' },
        { title: 'Single-Qubit Measurement', slug: 'partial_measurement' },
      ],
    },
    {
      title: 'QPU Operations 2',
      pages: [
        { title: 'SWAP Gate', slug: 'swap_gate' },
        { title: 'CNOT Gate', slug: 'cnot_gate' },
        { title: 'SWAP Puzzle', slug: 'swap_from_cnots' },
        { title: 'CPHASE Gate', slug: 'cphase' },
        { title: 'Entanglement', slug: 'entanglement' },
      ],
    },
    {
      title: 'Multi-Qubit Math',
      pages: [
        { title: 'Product-State Amplitude Table', slug: 'tensor_product_state' },
        { title: 'Tensor Product of Gates', slug: 'tensor_product_gates' },
        { title: 'Non-Factorable States', slug: 'entangled_state' },
      ],
    },
    {
      title: 'Superdense Coding',
      pages: [
        { title: 'Disentangling', slug: 'disentangle' },
        { title: 'Operating on Entanglement', slug: 'entanglement_operation' },
        { title: 'Discriminating Bell States', slug: 'discriminating_bell_states' },
        { title: 'Superdense Coding Circuit', slug: 'superdense_coding_circuit' },
      ],
    },
    {
      title: 'Quantum Teleportation',
      pages: [
        { title: 'Teleportation Circuit', slug: 'teleportation_circuit' },
        { title: 'Cascading Teleportation', slug: 'cascading_teleportation' },
        { title: 'Long-Distance Entanglement', slug: 'long_distance_entanglement' },
        { title: "Bell's Inequality & E91", slug: 'bell_inequality_e91' },
      ],
    },
    {
      title: 'Arithmetic',
      pages: [
        { title: 'Increment Circuit', slug: 'increment_circuit' },
        { title: 'Decrement Circuit', slug: 'decrement_circuit' },
        { title: 'Addition Circuit', slug: 'addition_circuit' },
        { title: 'Subtraction Circuit', slug: 'subtraction_circuit' },
        { title: 'Multiplication Circuit', slug: 'multiplication_circuit' },
        { title: 'Garbage Qubits and Uncomputation', slug: 'uncompute' },
      ],
    },
    {
      title: 'Logic Operations',
      pages: [
        { title: 'Quantum Logic Gates', slug: 'quantum_logic' },
        { title: 'Logic on Superpositions', slug: 'superposition_quantum_logic' },
        { title: 'Phase Logic', slug: 'phase_logic' },
        { title: 'Combining Phase Logic', slug: 'phase_logic_combination' },
        { title: 'Satisfiability Problem (SAT)', slug: 'sat' },
      ],
    },
    {
      title: 'First Quantum Algorithms',
      pages: [
        { title: "Deutsch's Algorithm", slug: 'deutsch_algorithm' },
        { title: 'Deutsch–Jozsa Algorithm', slug: 'deutsch_jozsa_algorithm' },
        { title: "Simon's Algorithm", slug: 'simons_algorithm' },
      ],
    },
    {
      title: "Grover's Search",
      pages: [
        { title: 'Inversion About the Mean', slug: 'grover_iam' },
        { title: 'Grover Iteration', slug: 'grover_iteration' },
        { title: 'Multiple Marked Values', slug: 'multiple_marked_values' },
        { title: 'How Reflection Works', slug: 'grover_iam_indetail' },
      ],
    },
    {
      title: 'Quantum Fourier Transform (QFT)',
      pages: [
        { title: 'Reading Out Patterns', slug: 'readout_of_patterns' },
        { title: 'Inverse QFT', slug: 'inverse_qft' },
        { title: 'Inside the QFT', slug: 'inside_the_qft' },
        { title: 'QFT Adder', slug: 'qft_adder' },
      ],
    },
    {
      title: 'Quantum Phase Estimation',
      pages: [
        { title: 'Eigenphases', slug: 'eigenphases' },
        { title: 'QPE Circuit', slug: 'quantum_phase_estimation_circuit' },
        { title: 'Phase Kickback', slug: 'phase_kickback' },
        { title: 'QPE Output', slug: 'qpe_output' },
      ],
    },
    {
      title: "Shor's Factoring Algorithm",
      pages: [
        { title: 'Reducing Factoring to Period Finding', slug: 'shor_hsp' },
        { title: 'Computing aˣ mod N', slug: 'shor_fx' },
        { title: 'Finding the Period r', slug: 'shor_r' },
        { title: 'Implementing aˣ mod N', slug: 'shor_u' },
        { title: 'Reading Out the Period Pattern', slug: 'shor_qft' },
        { title: 'Map of Complexity Classes', slug: 'complexity_classes' },
      ],
    },
    {
      title: 'Noise & Quantum Error Correction',
      pages: [
        { title: 'Decoherence', slug: 'decoherence' },
        { title: 'Bit-Flip Error Correction', slug: 'bit_flip_code' },
        { title: 'Phase-Flip Error Correction', slug: 'phase_flip_code' },
      ],
    },
    {
      title: 'Appendix',
      pages: [
        { title: 'Proof of the No-Cloning Theorem', slug: 'no_cloning_theorem_proof' },
      ],
    },
  ],
  'zh-cn': [
    {
      title: '简介',
      pages: [
        { title: '前言', slug: '' },
        { title: '什么是 QPU？', slug: 'qpu' },
        { title: 'QPU 擅长什么？', slug: 'what_qpu_do_faster' },
        { title: '量子电路', slug: 'quantum_circuit' },
        { title: 'Qni 入门', slug: 'qni_intro' },
      ],
    },
    {
      title: '量子比特',
      pages: [
        { title: '概率比特', slug: 'p_bit' },
        { title: '叠加态', slug: 'superposition' },
        { title: '量子比特', slug: 'qubit' },
        { title: '相位', slug: 'phase' },
        { title: '状态向量表示', slug: 'circle_notation' },
      ],
    },
    {
      title: 'QPU 指令（一）',
      pages: [
        { title: '与 CPU 指令的区别', slug: 'cpu_vs_qpu_operations' },
        { title: 'X 门（量子 NOT）', slug: 'x_gate' },
        { title: 'H 门', slug: 'h_gate' },
        { title: '量子干涉', slug: 'quantum_interference' },
        { title: 'PHASE 门', slug: 'phase_gate' },
        { title: 'WRITE 指令', slug: 'write_operation' },
        { title: 'MEASUREMENT 指令', slug: 'measurement_operation' },
        { title: 'CLONE 指令！？', slug: 'no_cloning_theorem' },
        { title: '组合门', slug: 'gate_combination' },
      ],
    },
    {
      title: '单量子比特的数学',
      pages: [
        { title: '振幅长度与概率', slug: 'amplitude_probability' },
        { title: '全局相位与相对相位', slug: 'global_relative_phase' },
        { title: '基与内积', slug: 'basis_inner_product' },
        { title: '矩阵与伴随', slug: 'matrix_adjoint' },
        { title: '幺正矩阵与观测量', slug: 'unitary_observable' },
        { title: '非对易性与不确定性', slug: 'uncertainty_principle' },
      ],
    },
    {
      title: '量子密码通信',
      pages: [
        { title: '量子密钥分发', slug: 'quantum_key_distribution' },
        { title: 'BB84 协议', slug: 'bb84_protocol' },
        { title: 'BB84 电路', slug: 'bb84_circuit' },
      ],
    },
    {
      title: '多量子比特',
      pages: [
        { title: '状态向量表示', slug: 'multi_qubit_circle_notation' },
        { title: '叠加态', slug: 'multi_qubit_superposition' },
        { title: '多量子比特上的运算', slug: 'multi_qubit_operation' },
        { title: '运算对', slug: 'operator_pair' },
        { title: '随机字节生成器', slug: 'random_byte_generator' },
        { title: 'PHASE 门', slug: 'multi_qubit_phase_gate' },
        { title: '单比特测量', slug: 'partial_measurement' },
      ],
    },
    {
      title: 'QPU 指令（二）',
      pages: [
        { title: 'SWAP 门', slug: 'swap_gate' },
        { title: 'CNOT 门', slug: 'cnot_gate' },
        { title: 'SWAP 谜题', slug: 'swap_from_cnots' },
        { title: 'CPHASE 门', slug: 'cphase' },
        { title: '量子纠缠', slug: 'entanglement' },
      ],
    },
    {
      title: '多量子比特的数学',
      pages: [
        { title: '积态的振幅表', slug: 'tensor_product_state' },
        { title: '门的张量积', slug: 'tensor_product_gates' },
        { title: '不可分解的状态', slug: 'entangled_state' },
      ],
    },
    {
      title: '超密集编码',
      pages: [
        { title: '解开纠缠', slug: 'disentangle' },
        { title: '操作纠缠态', slug: 'entanglement_operation' },
        { title: '区分贝尔态', slug: 'discriminating_bell_states' },
        { title: '超密集编码电路', slug: 'superdense_coding_circuit' },
      ],
    },
    {
      title: '量子隐形传态',
      pages: [
        { title: '量子隐形传态电路', slug: 'teleportation_circuit' },
        { title: '多级隐形传态', slug: 'cascading_teleportation' },
        { title: '远距离量子纠缠', slug: 'long_distance_entanglement' },
        { title: '贝尔不等式与 E91', slug: 'bell_inequality_e91' },
      ],
    },
    {
      title: '算术运算',
      pages: [
        { title: '自增电路', slug: 'increment_circuit' },
        { title: '自减电路', slug: 'decrement_circuit' },
        { title: '加法电路', slug: 'addition_circuit' },
        { title: '减法电路', slug: 'subtraction_circuit' },
        { title: '乘法电路', slug: 'multiplication_circuit' },
        { title: '垃圾比特与反计算', slug: 'uncompute' },
      ],
    },
    {
      title: '逻辑运算',
      pages: [
        { title: '量子逻辑门', slug: 'quantum_logic' },
        { title: '叠加态上的逻辑运算', slug: 'superposition_quantum_logic' },
        { title: '相位逻辑运算', slug: 'phase_logic' },
        { title: '相位逻辑运算的组合', slug: 'phase_logic_combination' },
        { title: '可满足性问题（SAT）', slug: 'sat' },
      ],
    },
    {
      title: '初识量子算法',
      pages: [
        { title: '多伊奇算法', slug: 'deutsch_algorithm' },
        { title: '多伊奇-约萨算法', slug: 'deutsch_jozsa_algorithm' },
        { title: '西蒙算法', slug: 'simons_algorithm' },
      ],
    },
    {
      title: '格罗弗搜索',
      pages: [
        { title: '均值翻折变换', slug: 'grover_iam' },
        { title: '格罗弗迭代', slug: 'grover_iteration' },
        { title: '放大多个振幅', slug: 'multiple_marked_values' },
        { title: '翻折的原理', slug: 'grover_iam_indetail' },
      ],
    },
    {
      title: '量子傅里叶变换 (QFT)',
      pages: [
        { title: '读取周期模式', slug: 'readout_of_patterns' },
        { title: '逆 QFT', slug: 'inverse_qft' },
        { title: 'QFT 的内部', slug: 'inside_the_qft' },
        { title: 'QFT 加法', slug: 'qft_adder' },
      ],
    },
    {
      title: '量子相位估计',
      pages: [
        { title: '固有相位', slug: 'eigenphases' },
        { title: '量子相位估计电路', slug: 'quantum_phase_estimation_circuit' },
        { title: '相位回踢', slug: 'phase_kickback' },
        { title: '量子相位估计的输出', slug: 'qpe_output' },
      ],
    },
    {
      title: '肖尔因数分解',
      pages: [
        { title: '归约到另一个问题', slug: 'shor_hsp' },
        { title: '计算 aˣ mod N', slug: 'shor_fx' },
        { title: '求周期 r', slug: 'shor_r' },
        { title: '实现 aˣ mod N', slug: 'shor_u' },
        { title: '读取周期模式', slug: 'shor_qft' },
        { title: '计算复杂度类的地图', slug: 'complexity_classes' },
      ],
    },
    {
      title: '噪声与量子纠错',
      pages: [
        { title: '退相干', slug: 'decoherence' },
        { title: '比特翻转纠错', slug: 'bit_flip_code' },
        { title: '相位翻转纠错', slug: 'phase_flip_code' },
      ],
    },
    {
      title: '附录',
      pages: [
        { title: '不可克隆定理的证明', slug: 'no_cloning_theorem_proof' },
      ],
    },
  ],
}

/**
 * Returns the chapter/page TOC for the given locale.
 * Japanese returns the full original TOC; other locales include only chapters
 * and pages whose localized Astro files exist.
 */
export function getToc(locale: Locale): TocChapter[] {
  if (locale === 'ja') return toc
  return localizedChapters[locale]
    .map(chapter => ({
      ...chapter,
      pages: chapter.pages.filter(page => isLocalePageAvailable(locale, page.slug)),
    }))
    .filter(chapter => chapter.pages.length > 0)
}
