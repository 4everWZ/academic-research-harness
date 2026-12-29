# Academic Research Harness

Two independently installable skills for writing research and communicating evidence visually:

- [Academic Writing](skills/academic-writing/): frame, draft or revise manuscripts, study exemplary writing, position contributions and check manuscript evidence.
- [Scientific Figures](skills/scientific-figures/): design or produce scientific plots, tables, diagrams and publication-ready figures, including standalone figure tasks. Its [drawing workflow](skills/scientific-figures/references/drawing-workflow.md), [composition references](skills/scientific-figures/references/composition-reference.md) and [editable export](skills/scientific-figures/references/editable-export.md) cover published figure examples, local editable components and native SVG/PowerPoint export.

Use either skill directory with your skill manager. Existing installations of `academic-research-harness` should migrate to `academic-writing`; install `scientific-figures` separately when needed. Caption-only prose belongs to writing; visual design and figure production belong to figures.

Tests, fixtures, and evaluation history live in `tests/`. Run the suite from the repository root:

```sh
python -m unittest discover -s tests
```

See the [progressive writing evaluation](tests/evals/progressive_writing/README.md) and [writing](tests/evals/behavior_cases.json) or [figure](tests/evals/figure_cases.json) behavior cases for evaluating the skills. Behavior cases require actual independent work and review; passing unit tests does not establish a behavioral pass.
