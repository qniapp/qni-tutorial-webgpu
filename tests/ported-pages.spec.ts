import { expect, test } from '@playwright/test'
// QPU fixture includes the original tutorial's updated Zoo count and citation (qni PR #599; port PR #10).
import qpu from './fixtures/qpu-original.json' with { type: 'json' }
import faster from './fixtures/what_qpu_do_faster-original.json' with { type: 'json' }
import pbit from './fixtures/p_bit-original.json' with { type: 'json' }
import superposition from './fixtures/superposition-original.json' with { type: 'json' }
import qubit from './fixtures/qubit-original.json' with { type: 'json' }
import phase from './fixtures/phase-original.json' with { type: 'json' }
import notation from './fixtures/circle_notation-original.json' with { type: 'json' }
import cpu from './fixtures/cpu_vs_qpu_operations-original.json' with { type: 'json' }
import write from './fixtures/write_operation-original.json' with { type: 'json' }
// Intro fixture includes the split Figma figures: capacitor/spin bits (57:2, 57:92),
// linear/quantum search (57:182, 57:244), public-key crypto/factoring time (57:306, 57:340).
import intro from './fixtures/index-original.json' with { type: 'json' }
import x from './fixtures/x_gate-original.json' with { type: 'json' }
import phaseGate from './fixtures/phase_gate-original.json' with { type: 'json' }
import measurement from './fixtures/measurement_operation-original.json' with { type: 'json' }
import noCloning from './fixtures/no_cloning_theorem-original.json' with { type: 'json' }
import combinations from './fixtures/gate_combination-original.json' with { type: 'json' }
import qkd from './fixtures/quantum_key_distribution-original.json' with { type: 'json' }
import bb84 from './fixtures/bb84_protocol-original.json' with { type: 'json' }
import multiCircle from './fixtures/multi_qubit_circle_notation-original.json' with { type: 'json' }
import multiSuperposition from './fixtures/multi_qubit_superposition-original.json' with { type: 'json' }
import multiOperation from './fixtures/multi_qubit_operation-original.json' with { type: 'json' }
import pairs from './fixtures/operator_pair-original.json' with { type: 'json' }
import randomByte from './fixtures/random_byte_generator-original.json' with { type: 'json' }
import bb84Circuit from './fixtures/bb84_circuit-original.json' with { type: 'json' }
import multiPhase from './fixtures/multi_qubit_phase_gate-original.json' with { type: 'json' }
import partial from './fixtures/partial_measurement-original.json' with { type: 'json' }
import swap from './fixtures/swap_gate-original.json' with { type: 'json' }
import cnot from './fixtures/cnot_gate-original.json' with { type: 'json' }
import swapPuzzle from './fixtures/swap_from_cnots-original.json' with { type: 'json' }
import entanglement from './fixtures/entanglement-original.json' with { type: 'json' }
import disentangle from './fixtures/disentangle-original.json' with { type: 'json' }
import entanglementOperation from './fixtures/entanglement_operation-original.json' with { type: 'json' }
import bellStates from './fixtures/discriminating_bell_states-original.json' with { type: 'json' }
import teleportation from './fixtures/teleportation_circuit-original.json' with { type: 'json' }
import cascading from './fixtures/cascading_teleportation-original.json' with { type: 'json' }
import longDistanceOriginal from './fixtures/long_distance_entanglement-original.json' with { type: 'json' }
import longDistanceOrbit from './fixtures/long-distance-entanglement-orbit.json' with { type: 'json' }
// Preserve the original structure data; only the added review prompts differ.
const longDistance = { ...longDistanceOriginal, orbitPrompts: longDistanceOrbit.length, orbit: longDistanceOrbit }
import cphase from './fixtures/cphase-original.json' with { type: 'json' }
import increment from './fixtures/increment_circuit-original.json' with { type: 'json' }
import decrement from './fixtures/decrement_circuit-original.json' with { type: 'json' }
import addition from './fixtures/addition_circuit-original.json' with { type: 'json' }
import subtraction from './fixtures/subtraction_circuit-original.json' with { type: 'json' }
import multiplication from './fixtures/multiplication_circuit-original.json' with { type: 'json' }
import logic from './fixtures/quantum_logic-original.json' with { type: 'json' }
import superdense from './fixtures/superdense_coding_circuit-original.json' with { type: 'json' }
import superLogic from './fixtures/superposition_quantum_logic-original.json' with { type: 'json' }
import phaseLogic from './fixtures/phase_logic-original.json' with { type: 'json' }
import phaseCombination from './fixtures/phase_logic_combination-original.json' with { type: 'json' }
import sat from './fixtures/sat-original.json' with { type: 'json' }
import satFixed from './fixtures/sat-circuit-negative-controls.json' with { type: 'json' }
import groverIam from './fixtures/grover_iam-original.json' with { type: 'json' }
import groverIamFixed from './fixtures/grover-iam-circuits-negative-controls.json' with { type: 'json' }
import groverIteration from './fixtures/grover_iteration-original.json' with { type: 'json' }
import multipleMarked from './fixtures/multiple_marked_values-original.json' with { type: 'json' }
import groverIndetail from './fixtures/grover_iam_indetail-original.json' with { type: 'json' }
import readoutPatterns from './fixtures/readout_of_patterns-original.json' with { type: 'json' }
import inverseQft from './fixtures/inverse_qft-original.json' with { type: 'json' }
import insideQft from './fixtures/inside_the_qft-original.json' with { type: 'json' }
import qftAdder from './fixtures/qft_adder-original.json' with { type: 'json' }
const replaced = new Set(['bit_quantum.svg','bit_capacitor.svg','grover_iam_coordinates.png','grover_iam_coordinates_mean.png','grover_iam_flip.png','grover_iam_flip_result.png','grover_iam_final_state.png','sat_result_state_vector.png','phase_logic_result.png','quantum_logic_result.png','entanglement_circuit.png','drone_field_abcd.png','2qubits_bit2_ket_pair.png','phase_bit1_ket_pair.png','phase_bit2_ket_pair.png','phase_bit3_ket_pair.png','H_bit1_ket_pair.png','H_bit2_ket_pair.png','H_bit3_ket_pair.png','X_bit1_ket_pair.png','X_bit2_ket_pair.png','X_bit3_ket_pair.png','ket_label_in_binary.png','bit1_ket_pair.png','bit2_ket_pair.png','bit3_ket_pair.png','rotation-by-pi-around-x-axis.png','matrix_multiplication.png','qpu_operations_matrix_and_state_vector.png','state_vector_norm1.png','reversible_matrix_multiplication.png','p_bit_graph.png','c_bit_and_p_bit.png','p0p1_graph.png','qbit_circular_state.png','bloch_sphere.png','amplitude_amplification_overview.png','argument_of_complex.png','logic_gates_and_not.png'])
for (const fixture of [qpu, faster, pbit, superposition, qubit, phase, notation, cpu, write, intro, x, phaseGate, measurement, noCloning, combinations, qkd, bb84, multiCircle, multiSuperposition, multiOperation, pairs, randomByte, bb84Circuit, multiPhase, partial, swap, cnot, swapPuzzle, entanglement, disentangle, entanglementOperation, bellStates, teleportation, cascading, longDistance, cphase, increment, decrement, addition, subtraction, multiplication, logic, superdense, superLogic, phaseLogic, phaseCombination, sat, groverIam, groverIteration, multipleMarked, groverIndetail, readoutPatterns, inverseQft, insideQft, qftAdder]) for (const width of [1440, 390]) {
  // The introduction's slug is empty; name it so the title has no leading space.
  test(`${fixture.slug || 'index'} preserves original structure at ${width}px`, async ({ page }) => {
    await page.setViewportSize({width,height:1000})
    await page.goto(`/qni-tutorial-webgpu/${fixture.slug ? fixture.slug + '/' : ''}`)
    if (['what_qpu_do_faster','superposition','qubit','phase','circle_notation','write_operation','x_gate','phase_gate','measurement_operation','gate_combination','bb84_protocol','multi_qubit_circle_notation','multi_qubit_superposition','multi_qubit_operation','operator_pair','random_byte_generator','bb84_circuit','multi_qubit_phase_gate','partial_measurement','swap_gate','cnot_gate','swap_from_cnots','entanglement','disentangle','entanglement_operation','discriminating_bell_states','teleportation_circuit','cascading_teleportation','long_distance_entanglement','cphase','increment_circuit','decrement_circuit','addition_circuit','subtraction_circuit','multiplication_circuit','quantum_logic','superdense_coding_circuit','superposition_quantum_logic','phase_logic','phase_logic_combination'].includes(fixture.slug)) await page.waitForFunction(() => document.documentElement.dataset.mathjax === 'ready')
    const approvedSpelling = (text: string) => text.replaceAll('グローヴァー', 'グローバー').replaceAll('グロヴァー', 'グローバー')
    await expect(page.locator('main h1')).toHaveText(approvedSpelling(fixture.title))
    // The introduction's approved rewrite intentionally changes the original subtitle.
    const description = fixture === intro ? '実践で学ぶ量子コンピュータプログラミング' : approvedSpelling(fixture.description)
    await expect(page.locator('.lede')).toHaveText(description)
    // Intro intentionally adds the Feynman citation, semiconductor caveat (PR #67), and FTQC note (PR #105).
    // what_qpu_do_faster intentionally adds the one-step basic instruction caveat (PR #76).
    const sidenotes = fixture === intro
      ? [...fixture.sidenotes, 'feynman', 'semiconductor', 'ftqc']
      : fixture === faster
        ? [...fixture.sidenotes, 'one-step-matrix', 'matrix-scaling', 'rounded-0707', 'input-time', 'approx-sqrt-half']
        : fixture.sidenotes
    await expect(page.locator('main .margin-note')).toHaveCount(sidenotes.length)
    for (const id of sidenotes) await expect(page.locator(`#margin-note-${id}`)).toHaveCount(1)
    if (fixture === intro) await expect(page.locator('capacitor-bit-explorer[data-original-image]')).toHaveCount(1)
    if (fixture === intro) await expect(page.locator('quantum-bit-explorer[data-original-image]')).toHaveCount(1)
    const images = fixture.images.filter(image => !replaced.has(image.split('/').at(-1)!))
    await expect(page.locator('main img')).toHaveCount(images.length)
    for (const image of images) await expect(page.locator(`main img[src="/qni-tutorial-webgpu/${image}"]`)).toHaveCount(1)
    if (fixture.slug === 'long_distance_entanglement') {
      await expect(page.locator('main orbit-reviewarea[color="blue"] orbit-prompt')).toHaveCount(3)
      await expect(page.locator('main script[src="https://js.withorbit.com/orbit-web-component.js"]')).toHaveAttribute('type', 'module')
    }
    await expect(page.locator('main orbit-prompt')).toHaveCount(fixture.orbitPrompts)
    const prompts = await page.locator('main orbit-prompt').evaluateAll(es => es.map(e => Object.fromEntries([...e.attributes].filter(a => !a.name.startsWith('data-astro-')).map(a => [a.name, a.value.replace(/\s+/g, '')]))))
    expect(prompts).toEqual(fixture.orbit.map(p => Object.fromEntries(Object.entries(p).map(([k,v]) => [k,v.replace(/\s+/g, '')]))))
    if (fixture.slug === 'long_distance_entanglement') {
      for (const prompt of prompts) {
        expect(`${prompt.question}${prompt.answer}`).not.toMatch(/[\u2460-\u2473\u24f5-\u24fe\u2776-\u277f]/u)
      }
    }
    await expect(page.locator('main qni-webgpu-circuit')).toHaveCount(fixture.slug==='write_operation' ? 2 : 'circuits' in fixture ? fixture.circuits.length : 0)
    if ('circuits' in fixture && fixture.slug!=='write_operation') {
      const expected = structuredClone(fixture.circuits)
      // The maintainer approved exactly the sixth circuit's final string slot to become numeric.
      if (fixture.slug === 'increment_circuit') expected[5].cols[expected[5].cols.length - 1] = [1]
      if (fixture.slug === 'sat') expected[0] = satFixed
      if (fixture.slug === 'grover_iam') expected[2] = groverIamFixed[2]
      expect(await page.locator('main qni-webgpu-circuit').evaluateAll(es => es.map(e => JSON.parse(e.getAttribute('circuit')!)))).toEqual(expected)
    }
    if ('amplitudes' in fixture) {
      const expectedAmplitudes = structuredClone(fixture.amplitudes)
      if (fixture.slug === phaseLogic.slug) for (const index of phaseLogic.approvedAmplitudeIndices) expectedAmplitudes[index].amplitude = expectedAmplitudes[index].amplitude.replace('0.70711','0.5')
      expect(await page.locator('main qubit-circle:not([data-original-image] qubit-circle)').evaluateAll(es => es.map(e => ({amplitude:e.getAttribute('data-amplitude'),ket:e.getAttribute('data-ket'),size:e.getAttribute('data-size')})))).toEqual(expectedAmplitudes)
    }
    expect(await page.locator('main mjx-merror').count()).toBe(0)
    await expect(page.locator('.toc-static [aria-current="page"]')).toHaveAttribute('href', `/qni-tutorial-webgpu/${fixture.slug ? fixture.slug + '/' : ''}`)
    expect(await page.locator('main').textContent()).not.toMatch(/\{%|endnmargin_note/)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    await expect(page.getByRole('link', { name: 'GitHub で Qni を見る', exact: true })).toHaveAttribute('href', 'https://github.com/qniapp/qni')
    await expect(page.locator('.site-header .brand-qni')).toHaveText('Qni')
    await expect(page.locator('.site-header .brand-tutorial')).toHaveText('TUTORIAL')
    if (fixture.slug === 'what_qpu_do_faster') {
      await expect(page.locator('matrix-multiplication-explorer[data-original-image]')).toHaveCount(1)
      expect(await page.locator('main mjx-container').count()).toBeGreaterThan(10)
      expect(await page.locator('main mjx-merror').count()).toBe(0)
      expect(await page.locator('main img').evaluateAll(es => es.every(e => (e as HTMLImageElement).complete && (e as HTMLImageElement).naturalWidth > 0))).toBe(true)
    }
  })
}
