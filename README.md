# SUBTEXT — Lyrical Linguistics & Songwriting Studio (v2.0)

An editorial songwriting studio that dissects lyrics not for textbook grammar correctness, but for **emotional subtext, power dynamics, dialect craft, and narrative architecture**.

## Features

- **Lyrical Architecture Matrix**:
  - Toggleable **Verbs (Action)** (`MODAL`, `PASSIVE`, `CONVERSION`) and **Nouns** (`RELATIONAL`) columns.
  - **Dynamic N-Subject Columns** (`Subject 1` through `Subject N`) that expand automatically for 2-, 3-, and 4+ perspective lines, plus manual **+ Add Subject** and click-to-shift reassignment.
  - **Hidden Subjects & Implied Perspectives** detection for possessive observers (*"My daddy"*) and relational nouns (*"bully"*, *"stranger"*, *"lover"*, *"enemy"*).
  - **Dialect & Intentional Rule-Breaking** recognition (Jamaican Patois / Iyaric `"rob I"` subject-object inversion, zero-derivation verbs like `"We forward"`, AAVE habitual `"be"` & negative concord, and `I → My → We` collective expansion arcs).
  - **Line-by-Line Score View** with `PIVOT` trigger badges for multi-line verses.
- **6-Pillar Master System Prompt (v2.0)**:
  1. **Relational Dynamics** (Explicit Agent, Explicit Recipient, Hidden Perspectives)
  2. **Dialect & Intentional Rule-Breaking** (`stylistic_grammar`)
  3. **Modal Verbs & Agency**
  4. **Tense & Emotional Distance** (with visual proximity scale)
  5. **Setup & Payoff Mapper** (Setup Line(s) → Pivot Trigger → Payoff Line(s))
  6. **Creative Rewrite Sandbox** (single-element mutations + instant Quick Levers)
- **Dual Analysis Engine**:
  - **Studio Local Engine**: Instant offline analysis with 7 curated grammar studies.
  - **Gemini Live AI**: Plug in your own Gemini API key (`gemini-2.5-flash` or `gemini-2.5-pro`) in Settings (stored only in browser `localStorage`) with strict v2.0 JSON schema output.
- **Tools**: Side-by-side **Compare** modal, **JSON** schema inspector, and local **Songbook** archive.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Production Build

```bash
npm run build
npm run preview
```
