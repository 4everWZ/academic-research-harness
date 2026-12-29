# Figure Design and Evidence

Use the practices that resolve the specific visual or scientific problem, rather than applying a fixed chart template.

## Choose a comparison and its visual encoding

- Compare quantities on a common scale when judgments depend on their relative values. Use a table when exact numbers, multiple metrics or conditions are the primary task. Group panels by their scientific relationship; keep the meaning and ordering of shared encodings consistent.
- Preserve pairing when the evidence is matched, for example with aligned points or connected pairs when the individual changes matter. Use distributions or individual observations where an aggregate would hide heterogeneity. Mark important exceptions instead of hiding them behind an average.
- Show the measured unit, reference condition and direction of improvement where needed. Make normalization and nonlinear axes clear; choose axes and baselines that convey the difference faithfully.
- Use intervals or error bars only when their quantity and basis are known. Distinguish variation over observations from uncertainty over independent repetitions. Keep denominators and missing conditions identifiable.

## Explain operations and observations

- Study exemplars for the explanatory problem, not just visual polish. Identify what each panel lets a reader understand: the motivating phenomenon, a mechanism or operation, a decisive comparison, or an observed failure. Use composed visuals where they communicate relationships more clearly than separate panels or text. Do not copy the example's artwork or import results from another study.
- A mechanism or workflow diagram should express the actual components, relationships and flow specified by the method. Start from a meaningful scientific object or example; show its inputs, intermediate states, outputs and the relationships that change the result. Use scientific schematics, task observations, spatial geometry, time sequences, or data representations where they help explain the operation. A chain of text boxes alone is insufficient when a concrete visual can convey the mechanism more clearly; a simple diagram remains appropriate when it is the clearest representation.
- Combine a representative observed example with a mechanism or comparison where it anchors interpretation: for instance, original imaging frames beside their transformation, a sensor trace aligned to a decision point, or a spatial sample overlaid with the measured geometry. Use actual data or images when available; use clearly identified conceptual examples otherwise. Do not fabricate observations, decorate the diagram with unrelated imagery, or duplicate numbers already communicated more effectively in a table.
- Where scientific imagery is the evidence, use the supplied observations, preserve their provenance and content, and label relevant scaling or processing. Keep annotations and illustrative overlays distinguishable from the underlying observations.
- Use visual forms specific to the science: sensors or robots in context, image or tensor transformations, aligned before/after states, prediction overlays and failure examples. Text and numbers annotate these visuals; a compact quantitative-only plot is appropriate when it answers the scientific question on its own.
- For unfamiliar composition or visual vocabulary, inspect relevant conference figures through [FigureAtlas](https://alanyu04.github.io/FigureAtlas/) or original papers. Adapt the composition to the actual method; use compatible reusable vector components when useful. FigureAtlas's [MIT code and editable output tooling](https://github.com/AlanYu04/FigureAtlas) can be used as an optional renderer, with named layers for text, shapes, arrows and icons; paper figures remain references, and third-party asset terms apply separately. Use the existing project toolchain when it fits, rather than requiring its picker, state machine, or full asset download.
- Make visual hierarchy serve the key relationship: use concise labels, meaningful alignment and enough separation between panels. Do not rely solely on hue where groups also need to be distinguishable by labels, symbols or styling.

## Deliver a usable figure

Use the author's existing toolchain and editable source when possible. Generate data-derived marks from the designated records; keep transformations and values traceable through that source. Choose editable vector output where suitable and preserve appropriate raster detail for image data. Apply actual outlet requirements for dimensions, fonts, file format, resolution and anonymity rather than treating any one publisher's rules as universal.

Inspect the exported figure at intended publication or presentation size to detect unreadable labels, overlap, clipping, ambiguous encoding or discrepancies from the underlying values. Fix significant failures. The caption should identify the comparison, relevant conditions, and uncertainty encoding when used; avoid duplicating the results section.

## Useful source guidance

- [Cleveland and McGill, Graphical Perception (1984)](https://doi.org/10.1080/01621459.1984.10478080): choose encodings for accurate comparisons.
- [Rougier, Droettboom and Bourne, Ten Simple Rules for Better Figures (2014)](https://doi.org/10.1371/journal.pcbi.1003833): design for the audience, message and output medium.
- [Nature research figure guide](https://research-figure-guide.nature.com/figures/preparing-figures-our-specifications/): practical examples of accessibility and editable figure delivery; consult the actual target outlet for its own requirements.
