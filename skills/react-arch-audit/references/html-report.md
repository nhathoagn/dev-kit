# Visual HTML Report Format

Render architectural audit candidates as a single self-contained HTML file in the OS temp directory (`<tmpdir>/architecture-review-<timestamp>.html`) using Tailwind CDN and Mermaid CDN. Mix Mermaid graphs with hand-built CSS/SVG editorial diagrams so each candidate's structural problem reads at a glance.

## Scaffold

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Architecture review — {{repo name}}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script type="module">
      import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";
      mermaid.initialize({ startOnLoad: true, theme: "neutral", securityLevel: "loose" });
    </script>
    <style>
      .seam { stroke-dasharray: 4 4; }
      .leak { stroke: #dc2626; }
      .deep { background: linear-gradient(135deg, #0f172a, #1e293b); }
    </style>
  </head>
  <body class="bg-stone-50 text-slate-900 font-sans">
    <main class="max-w-5xl mx-auto px-6 py-12 space-y-12">
      <header>...</header>
      <section id="candidates" class="space-y-10">...</section>
      <section id="top-recommendation">...</section>
    </main>
  </body>
</html>
```

## Header & Legend

Show repo name, date, scope/hot-spot basis, and a compact visual legend:
- Solid box = module
- Dashed line = seam
- Red arrow = leakage across seam
- Thick dark box = deepened module

Skip introductory paragraphs; go straight to the candidate cards.

## Candidate Card (`<article>`)

Keep prose sparse and use the exact vocabulary from [deep-modules-and-seams.md](../../react-architecture/references/deep-modules-and-seams.md) (`module`, `interface`, `implementation`, `depth`, `deep`, `shallow`, `seam`, `adapter`, `leverage`, `locality`).

- **Title:** Short action phrase naming the deepening (e.g., *"Collapse the Order confirmation hook chain"*).
- **Badge row:**
  - Recommendation strength: `Strong` (emerald), `Worth exploring` (amber), `Speculative` (slate).
  - Dependency category tag: `in-process`, `local-substitutable`, `ports & adapters`, or `mock`.
- **Files:** Monospaced list (`font-mono text-sm`).
- **Before / After diagram:** Two side-by-side columns (~320px tall) carrying the visual explanation.
- **Problem:** One sentence stating what hurts.
- **Solution:** One sentence stating what changes.
- **Wins:** Concise bullets (≤6 words each) framed in glossary terms (e.g., *"Locality: validation & submit stay together"*, *"Leverage: 1 hook interface, 4 callers"*, *"Delete 3 shallow pass-through wrappers"*). Avoid vague bullets like *"cleaner code"* or *"easier to maintain"*.
- **ADR callout (optional):** One-line amber warning box only when revisiting an existing ADR is genuinely warranted.

## Diagram Patterns (Mix to Fit the Problem)

1. **Mermaid `flowchart` / `sequenceDiagram`:** Best for dependency tangles, cross-slice leakage, or multi-hop call chains (`classDef leak stroke:#dc2626,stroke-width:2px;`).
2. **Hand-built boxes & inline SVG arrows:** Best when the "after" state should visually read as one thick-bordered deep module with faded internal helpers.
3. **Cross-section bands:** Stack horizontal bands (`h-12 border-l-4`) to expose thin pass-through layers (e.g., `Page -> Container -> Hook -> Service -> Client` collapsed into 1 deep slice).
4. **Mass diagram:** Two rectangles per module comparing interface height vs. implementation height — before: wide/tall interface + thin implementation; after: compact interface + tall implementation.
5. **Call-graph collapse:** Nested boxes before vs. one outer module with faded internal calls after.

## Top Recommendation Section

One prominent card at the bottom: candidate name, one sentence explaining why it delivers the highest leverage/locality first, and an anchor link (`#candidate-1`) to its card.
