# Composition References

Choose references by the visual problem, not a house style. Inspect the actual figure; adapt how it explains a scientific relationship without copying artwork or importing results.

## Recent published figures (2025–2026)

| Visual question | Published exemplar | What to transfer |
| --- | --- | --- |
| Distinct tensor inputs, attention scope and multiple outputs | [VGGT, CVPR 2025 Best Paper, Fig. 2](https://openaccess.thecvf.com/content/CVPR2025/papers/Wang_VGGT_Visual_Geometry_Grounded_Transformer_CVPR_2025_paper.pdf#page=3) | Actual views become colored patch/token groups; view identity and camera tokens remain recognizable through global and frame attention, then lead to their distinct heads and outputs. |
| Explain a numerical transformation rather than listing operations | [FAST, RSS 2025, Fig. 4](https://arxiv.org/pdf/2501.09747#page=5), [proceedings](https://roboticsproceedings.org/rss21/p012.html) | A signal becomes frequency coefficients, sparse matrix, flattened sequence and compressed tokens. The example demonstrates the operation; it is not additional empirical evidence. |
| Cross-modal correspondence and feature representations | [ScaleEvent, CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Scaling_Dense_Event-Stream_Pretraining_from_Visual_Foundation_Models_CVPR_2026_paper.pdf#page=1), [Fig. 2](https://arxiv.org/html/2603.03969v1#S3.F2), [Fig. 4](https://arxiv.org/html/2603.03969v1#S3.F4) | Mark corresponding regions on real event/RGB observations; align feature PCA and similarity maps across scales and settings. The image grid is informative because rows and columns encode real conditions. |
| Connect an experimental observation to inferred physical fields | [HB-ARFM, ICML 2026](https://proceedings.mlr.press/v306/zou26g.html), [Fig. 1](https://arxiv.org/html/2606.00349v1#S1.F1), [Fig. 3](https://arxiv.org/html/2606.00349v1#S5.F3) | Images of boiling, segmentation/optical flow, sparse physical observables, and reconstructed fields form a traceable pipeline; compare observed/target/prediction fields with shared physical scales and units. |
| Show actual decisions and outcomes | [π0.5, CoRL 2025](https://proceedings.mlr.press/v305/black25a.html), [Fig. 7](https://arxiv.org/html/2504.16054v1#S5.F7) | Align observed task frames and the corresponding model predictions within representative episodes, then separate quantitative evaluation across tasks. |
| Multi-modal architecture and matched measurements | [AlphaGenome, Nature 2026, Fig. 1](https://www.nature.com/articles/s41586-025-10014-0/figures/1), [Fig. 2](https://www.nature.com/articles/s41586-025-10014-0/figures/2) | Partition the sequence into connected representations and outputs at different resolutions. Share genomic-position axes for observed/predicted tracks, use a meaningful zoom detail, and summarize quantitative evidence separately. A table with adjacent bars makes heterogeneous benchmark metrics comparable without merging their units. |

Other relevant references: [PolaRiS, RSS 2026, Fig. 5](https://arxiv.org/pdf/2512.16881#page=9) aligns matched real and simulated scenes. [NeRF, ECCV 2020, Fig. 2](https://arxiv.org/pdf/2003.08934#page=5) traces physical samples through a model and rendering. [U-Net, MICCAI 2015, Fig. 1](https://arxiv.org/pdf/1505.04597#page=2) and [ResNet, CVPR 2016, Fig. 2](https://arxiv.org/pdf/1512.03385#page=2) show meaningful spatial/skip connections. [Nature Methods, The overview figure (2011), Figs. 1–2](https://mcmanuslab.ucsf.edu/sites/mcmanuslab.ucsf.edu/files/event/file-attachments/data-visualization-nature-methods-selected.pdf#page=2) shows why visual identity should persist across operations and comparisons.

## Local composition sketches

The bundled FigureAtlas kit has 20 original, searchable composition sketches. From the skill directory run `node scripts/atlas.cjs refs`, or search with English/Chinese terms such as `node scripts/atlas.cjs refs time series` or `node scripts/atlas.cjs refs 对照`. Open the relevant match with `node scripts/atlas.cjs ref window window.svg`. These sketches are editable visual examples, not research evidence.

| Need | Local keys | What to transfer |
| --- | --- | --- |
| Show data or align two states | `patch`, `tiles`, `shift` | Link a region, transformation or displacement to the object it acts on. |
| Explain a decision through time or space | `window`, `route`, `branch` | Show the interval, trajectory or branch that changed the event. |
| Compare matched conditions or exceptions | `ablation`, `range`, `confusion`, `tradeoff` | Use a shared scale or aligned comparison; do not invent uncertainty. |
| Explain sources and feedback | `channels`, `review`, `evidence` | Connect real inputs, revisions or results to their source. |

[Editable export](editable-export.md) includes scene/glyph commands and toolchain choices. The [live FigureAtlas gallery](https://alanyu04.github.io/FigureAtlas/) is another reference when local examples and selected papers do not fit; do not download the gallery or require a picker for routine figure work.
