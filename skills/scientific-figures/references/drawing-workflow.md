# Scientific Drawing Workflow

## 1. Choose the visual question and composition

Identify the main relationship, figure role (overview, mechanism, case, comparison), necessary quantities/terms and target publication size. For a new or unresolved composition, inspect a few relevant [published examples](composition-reference.md) and identify specifically what their visual forms explain. Follow the author's known preferences; show a small set of genuinely different visual references when a style choice matters and is still unclear.

For complex figures, establish the objects, panel roles, flow and alignment in a rough layout before adding semantic color and detail. Simple figures or local revisions can proceed directly. Use complementary panels to show a phenomenon, mechanism, comparison or exception as needed.

## 2. Draw objects and operations, not a list of modules

Show the same meaningful object or datum across its real transformations. Make relationships legible through geometry, token/feature grids, sensor traces, sequences and arrows with specific operation names. Keep corresponding elements recognizable. Distinguish data-flow arrows from callout leaders. A plain diagram is appropriate when it suffices; use richer scientific imagery or intermediate representations when boxes alone cannot explain the mechanism.

For model architectures, represent the implemented operations and shapes from the supplied method specification, code or executed shape observations. Show how patches, tensors, tokens, skip connections, concatenations, reductions or decoded outputs change. Do not invent dimensions, stages or learned features. A schematic tensor illustrates a defined operation; it does not establish a trained activation or experimental result.

## 3. Anchor visual evidence to its real source

Anchor methods and comparisons to concrete observations when they matter. Align sensor images and traces to the actual acquisition or decision time, or geometry with the corresponding waveform and label. Keep different axes (e.g. propagation time versus physical depth) distinct unless their mapping is established. Preserve image content, provenance, scale, crop and intensity conventions; distinguish conceptual illustrations and reconstructed/replayed images from recorded observations. Use actual feature maps, reconstructions, predictions or trajectories when making claims about behavior, and identify untrained demonstrations. Do not create missing observations.

## 4. Match comparisons to the scientific question

Compare on common scales where relative values matter; use tables when exact values or heterogeneous metrics are the focus. Preserve pairings with aligned points or connected pairs; show distributions or individual values if summaries hide meaningful variation. Keep denominators, meaningful exceptions, baselines, units, transformations, normalization and uncertainty definitions clear. Report missing observations separately from zero. Use intervals only when the basis is known; distinguish variation over observations from uncertainty over independent repetitions.

Use dense arrays when ordering or spatial structure conveys evidence, such as feature maps at different resolutions or ordered temporal states. For repeated unordered trials with few exceptions, use direct counts, paired points, small multiples or a compact annotation of the exceptional case. Avoid making a large grid or overlapping scatter simply to display every value where the resulting marks do not answer the question.

## 5. Finish with readable labels and editable source

Keep graphic text to necessary panel or object names, concise operation labels, units, values, legends and meaningful scale annotations. Put interpretation, methods, experimental conditions and uncertainty definitions in caption or body rather than explanatory paragraphs or sentence-length footers baked into the figure. Keep short local context when needed to read the figure.

Use high-contrast text and a useful size/weight hierarchy at final physical size, rather than tiny pale-gray lettering. Follow the author and venue rather than imposing bold-only type, a fixed palette or asymmetric layout. Give colors and symbols meaningful roles; use line styles or markers when color alone is insufficient.

Keep actual evidence traceable to its source and retain editable files. Use named independent elements where helpful; revise the affected elements rather than rebuilding unaffected parts. Apply the actual target's dimensions, font, file format and resolution. Inspect the rendered output for real scientific agreement, clarity, collisions, clipping and legibility. Fix significant issues and deliver the requested format with its source, not extra intermediate versions.

## Sources and workflow inspiration

- [Cleveland and McGill (1984)](https://doi.org/10.1080/01621459.1984.10478080), [Heer and Bostock, CHI 2010](https://idl.uw.edu/papers/crowdsourcing-graphical-perception), and [Ten Simple Rules for Better Figures (2014)](https://doi.org/10.1371/journal.pcbi.1003833): choose accurate encodings for the scientific audience, message and medium.
- [Nature Research Figure Guide](https://research-figure-guide.nature.com/) and [PLOS Computational Biology figures](https://journals.plos.org/ploscompbiol/s/figures): use the intended outlet's specifications.
- [FigureAtlas design walkthrough](https://github.com/AlanYu04/FigureAtlas/blob/aaa9df70323e1fbea463d4cc6449bc2fc02abda1/docs/WALKTHROUGH.md) and [workflow](https://github.com/AlanYu04/FigureAtlas/blob/aaa9df70323e1fbea463d4cc6449bc2fc02abda1/skills/figure-atlas/SKILL.md): useful reference selection, structure-first sketching, visual refinement and localized edits. Use those practices when helpful; no obligatory picker, approval gate, full state machine, stylesheet or preset is required.
