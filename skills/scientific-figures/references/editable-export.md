# Editable Scientific Figures and Export

Use the project's existing editable source and renderer when they fit. The bundled FigureAtlas vector kit includes native SVG and PowerPoint exports, all 16 original research glyphs and 20 searchable [composition sketches](composition-reference.md). No service, picker, package install or atlas download is required.

## Build and revise vectors

Run from the skill directory (Node 20+); write requested outputs in the project. These commands create a scene and export native editable elements:

```sh
node scripts/atlas.cjs demo paired-sensors.json
node scripts/atlas.cjs render paired-sensors.json paired-sensors.svg
node scripts/atlas.cjs render paired-sensors.json paired-sensors.pptx
```

The [worked example](../scripts/paired-sensors.cjs) pairs a sensor cross-section with a plot derived from its coordinates. Its distances are illustrative, not experimental observations. Edit the source or scene JSON for the actual geometry and required output. In the plot helper, supply the actual ordered `[x,y]` samples; `null` marks a gap, not a zero.

```js
const {canvas, series, save} = require('/path/to/scientific-figures/scripts/atlas.cjs');
const c = canvas('Sensor readout', 640, 360);
series(c, 'Measured signal', samples, {x:65,y:35,w:510,h:255}, timeDomain, valueDomain, '#006D73');
c.text('time unit', 'Time (ns)', 220, 301, 175, 17, '#182C38', false, 'center');
save(c.scene, 'readout.svg');
```

For a useful visual object, run `node scripts/atlas.cjs glyphs` or `node scripts/atlas.cjs glyph gripper gripper.pptx`. In a scene use `glyph(c,'gripper',x,y,size)` or a suitable attention, retrieval, diffusion or error-bar glyph. Their marks illustrate concepts; plot measured values with `series` or data tools. Scenes use named elements and groups with `rect`, `oval`, `line`, `path` and `text`. Retain the editable scene or source; revise the relevant named elements and preserve unaffected parts. Reference SVGs can be edited directly but are not input scenes for the PPTX exporter.

## Real data and image-aware tools

The bundled renderer is vector-only. Keep photos, microscopy, B-scans, feature maps or rollout frames in the existing image-aware toolchain instead of replacing evidence with a drawn substitute. Reuse mature tools if the project already uses them:

- [Torchvision feature extraction](https://docs.pytorch.org/vision/stable/feature_extraction.html), native forward hooks or shape tracing can extract actual intermediate tensor outputs; confirm axis meanings and define projections and normalizations.
- [Matplotlib image annotation](https://matplotlib.org/stable/gallery/text_labels_and_annotations/demo_annotation_box.html) and [zoom insets](https://matplotlib.org/stable/gallery/subplots_axes_and_figures/zoom_inset_axes.html) tie real images or details to physical data coordinates and timelines.
- [gprMax B-scan example](https://docs.gprmax.com/en/latest/examples_simple_2D.html#b-scan-from-a-metal-cylinder) and [plotting utilities](https://docs.gprmax.com/en/latest/inc_Plotting.html) show how its actual transmitter/receiver acquisition yields measured or simulated traces and a B-scan with the appropriate time axis.

Render and inspect the requested deliverable at intended size. Keep source and required final artifact rather than generating redundant exports.

## Attribution and maintenance

The [FigureAtlas source at the bundled revision](https://github.com/AlanYu04/FigureAtlas/tree/aaa9df70323e1fbea463d4cc6449bc2fc02abda1/src) supplies the scene, native PPTX export and authored guide examples. The PPTX writer has one local change: preserve scene notices in nonvisual metadata. The original `research-*` entries in upstream `src/craft/vectors.js` are packed here as editable geometry: [glyph data](../scripts/figureatlas/research-glyphs.json). The [MIT notice](../scripts/figureatlas/LICENSE) travels with the bundled source. The full conference gallery, paper thumbnails and external icon packs are not included. Published figures are references, not copied assets. When refreshing, check the upstream license, module interfaces and the two editable exports.
