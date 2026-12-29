# Offline FigureAtlas kit

Use these components directly when the project needs an editable diagram or a new figure source. The installed skill includes the renderer, all 16 original FigureAtlas research glyphs and 20 searchable, original composition sketches. No service, picker, package install or atlas download is involved. Keep an existing project figure script when it already fits.

## Find a composition without scanning the gallery

From the skill directory, run `node scripts/atlas.cjs refs` or search by English or Chinese terms (Node 20+). `node scripts/atlas.cjs refs time series` finds the event window; `node scripts/atlas.cjs refs 对照` finds multiple comparisons. Open any match locally, e.g. `node scripts/atlas.cjs ref window window.svg`. These SVGs are design examples, not evidence or data.

| Need | Local keys | What to transfer |
| --- | --- | --- |
| Show the scientific object or align two states | `patch`, `tiles`, `shift` | Link a region, transformation or displacement to the object it acts on. |
| Explain a decision through time or space | `window`, `route`, `branch` | Show the interval, trajectory or branch that changed what happened. |
| Compare conditions or exceptions | `ablation`, `range`, `confusion`, `tradeoff` | Give matched conditions a shared scale; show failures or uncertainty only if observed. |
| Explain sources and feedback | `channels`, `review`, `evidence` | Connect an actual input, revision or result with its source. |

Primary-paper examples, chosen for the visual problem rather than for a house style:

- **Architecture at multiple scales:** [Ronneberger et al., U-Net, MICCAI 2015, Fig. 1](https://arxiv.org/pdf/1505.04597#page=2). Feature maps at corresponding resolutions line up, so the cross-scale connections can be traced.
- **One operation that changes a computation:** [He et al., Deep Residual Learning, CVPR 2016, Fig. 2](https://arxiv.org/pdf/1512.03385#page=2). The shortcut visibly bypasses the learned transform and rejoins it at addition. [Fig. 1](https://arxiv.org/pdf/1512.03385#page=1) instead answers an empirical question: matching training and test plots reveal the degradation with depth in the plain nets.
- **Compare mechanisms on the same task:** [Chi et al., Diffusion Policy, RSS 2023, Fig. 1](https://roboticsproceedings.org/rss19/p026.pdf#page=1). The same observation-to-action question anchors three representations: an explicit distribution, an energy landscape and a denoising field. Adapt the shared frame of reference, not the paper's drawings.

No conference-paper artwork is copied into the skill. The [figure design notes](figure-design.md) separately link empirical visualization research and publisher specifications.

## Build and export

Run from the skill directory; write outputs in the project. These three commands create an editable scene, an SVG and a PowerPoint with native shapes and text from one source:

```sh
node scripts/atlas.cjs demo paired-sensors.json
node scripts/atlas.cjs render paired-sensors.json paired-sensors.svg
node scripts/atlas.cjs render paired-sensors.json paired-sensors.pptx
```

The [worked example](../scripts/paired-sensors.cjs) pairs a sensor cross-section with a plot derived from its coordinates. Its distances are illustrative, not experimental observations. Edit the source or scene JSON for your own geometry. For measured series, supply your own ordered `[x,y]` pairs; `null` marks a gap, not zero. This is the whole plotting interface for a panel:

```js
const {canvas, series, save} = require('/path/to/scientific-figures/scripts/atlas.cjs');
const c = canvas('Sensor readout', 640, 360);
series(c, 'Measured signal', samples, {x:65,y:35,w:510,h:255}, timeDomain, valueDomain, '#006D73');
c.text('time unit', 'Time (ns)', 220, 301, 175, 17, '#182C38', false, 'center');
save(c.scene, 'readout.svg');
```

For an object rather than a box, run `node scripts/atlas.cjs glyphs` or `node scripts/atlas.cjs glyph gripper gripper.pptx`. In a scene use `glyph(c,'gripper',x,y,size)` or choose attention, retrieval, diffusion, error bars, and other supplied glyphs. Their illustrative marks stand for concepts; plot measured values with `series` or the project's data tools. These vector elements stay individually editable and retain attribution in both export formats.

Use named groups and `rect`, `oval`, `line`, `path`, `text` for editable mechanisms. Label both plotted axes in the actual figure. The renderer is vector-only: preserve real photographs, microscopy, B-scans or rollout frames in the project's image-aware toolchain, rather than tracing away their evidence. Reference SVGs can be opened and edited directly; they are not input scenes for the PPTX exporter.

## Source and maintenance

The [FigureAtlas source at the bundled revision](https://github.com/AlanYu04/FigureAtlas/tree/aaa9df70323e1fbea463d4cc6449bc2fc02abda1/src) supplies the scene, native PPTX export and authored guide examples. The PPTX writer has one local change: preserve scene notices in nonvisual metadata. The 16 original `research-*` entries in upstream `src/craft/vectors.js` are packed here as editable geometry; see [native glyph data](../scripts/figureatlas/research-glyphs.json). Their [MIT notice](../scripts/figureatlas/LICENSE) travels with the files. The full conference gallery, paper thumbnails and external icon packs are not included. Use the [live gallery](https://alanyu04.github.io/FigureAtlas/) only when the local set and known primary figures do not fit. When refreshing, check the upstream license, module interfaces and the two editable exports.
