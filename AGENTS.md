# Qni Tutorial Editorial & Engineering Rules

These rules are enforced by `tests/editorial-lint.unit.mjs` (`pnpm run test:unit`) and Playwright CI.

## 1. Section Opening Intro & First Heading (Mandatory)
- Every section MUST begin with **exactly one `<p>`** immediately after `<TutorialLayout ...>`, followed **immediately by an `<h2>`** before the main body begins (no second `<p>`, figure, or circuit before the first `<h2>`).
- Keep the opening `<p>` to **2 sentences, 2–3 lines max**:
  - JA / ZH-CN: **≤ 2 sentences**, **≤ 140 characters** (plain text, excluding HTML/TeX).
  - EN: **≤ 2 sentences**, **≤ 250 characters**.
- Briefly connect from the previous section and state what this section covers.

## 2. Orbit Quizzes (Mandatory & Rich on Every Section)
- Every modernized, newly added, or localized section MUST include an Orbit quiz at the end:
  - Semantic heading: `<h2>クイズ</h2>` (JA), `<h2>Quiz</h2>` (EN), `<h2>测验</h2>` (ZH-CN) (or `<h3>` for per-subsection quizzes).
  - `<orbit-reviewarea color="brown">` with **at least 4 `<orbit-prompt>` items** (each having either `question` + `answer`, or `cloze`).
  - Explicit `<script is:inline type="module" src="https://js.withorbit.com/orbit-web-component.js"></script>` (not loaded by `TutorialLayout.astro`).
- Always wrap `<orbit-prompt>` attributes containing `\` in `{String.raw`...`}` so Astro does not interpret `\v`, `\r`, `\f`, `\b`, `\t`, `\n` as JS escapes.

## 3. Interactive Widgets & Layout
- Keep every interactive widget focused on **0–1 slider**, no redundant progress bars or duplicate `<output>` summaries.
- Use the **Flexoki light palette** (`#FFFCF0`, `#F2F0E5`, `#DAD8CE`, `#100F0F`, `#205EA6`, `#24837B`, `#BC5215`, `#5E409D`).
- Every block child (cards, tables, figures, explorers) MUST stay within `max-width: var(--prose-width, 560px)` with zero horizontal overflow at `320px`, `390px`, and `1280px`.

## 4. Qni WebGPU Circuit Embeds
- Always pass circuit JSON via `circuit='{"cols":[...]}'` (never `cols=`).
- Set `max-wire-count` explicitly and add `run-button` whenever a circuit ends with `Measure`.

## 5. Build, Test, and Sync
- Local build: `QNI_WEBGPU_SOURCE=/home/yasuhito/Work/qni-webgpu pnpm run build`
- Unit tests (includes editorial lint): `pnpm run test:unit`
- Legacy site sync (`/home/yasuhito/Work/qni`): update `scripts/compose-introduction.mjs` and `scripts/compose-introduction.test.mjs`, verify with `node --test scripts/compose-introduction.test.mjs`, push with `--no-verify` when local Postgres is not running.
