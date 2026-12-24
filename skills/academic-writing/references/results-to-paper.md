# From Results to a Paper

## Build the argument from the completed work

Start with the author's question and supplied findings. For a new paper or substantial reframing, identify what a reader familiar with the closest work could conclude before and after seeing these results. When several contributions fit, choose a consequential change in understanding with the strongest distinguishing evidence. If an early slogan no longer fits, propose a better framing without redefining the method or evaluation.

Before drafting a new paper or substantially reframing one, study multiple strong papers that solve the current explanatory problem. Reuse relevant exemplars already studied. Reconstruct how their opening, decisive comparison, figures and result sequence let the reader reach the conclusion; adapt the reasoning and presentation choices that fit this paper. Use [literature.md](literature.md) to find suitable exemplars when necessary. Keep this analysis out of the manuscript unless requested. A local edit uses the established argument and does not trigger exemplar study.

Settle the paper's argument before polishing its sections. An outline is optional.

Apply [writing-style.md](writing-style.md) throughout drafting: frame contributions through the research object, model and findings, without disclaiming unmade claims.

When necessary values, comparisons or definitions are missing, ask the author and pause the dependent passage. Do not silently omit missing columns or present partial evidence as complete. Keep gap reports such as "data are missing, so no claim is made" outside the manuscript. Continue only independent writing; identify unfinished scope in the conversation.

Order evidence by the questions it resolves: establishing the finding, explaining a design choice or locating a boundary or cost. Let each result motivate the next decisive comparison. Material reversals and exceptions belong in the argument and may change the thesis.

## Use each result for the question it answers

| Writing situation | Useful move |
|---|---|
| Main benchmark table | Select the comparisons that decide the research question. Distinguish consistent gains from gains concentrated in a condition; do not let an average obscure a reversal that changes the thesis. |
| Component ablation | Quantify the component's effect under the tested removal or replacement. Discuss a mechanism only to the extent established by the study; a scoped ablation finding needs no extra mechanism disclaimer. |
| Robustness or transfer | Organize by the shift or condition where behavior changes. Make adaptation inputs, such as labeled target examples, part of the interpretation when they determine what kind of robustness was evaluated. |
| Efficiency comparison | Connect the observed quality gain to its measured cost. Equal parameter count does not cancel higher latency; a measured latency difference should not be converted into an untested deployment verdict. |
| Sensitivity analysis | Explain where the conclusion holds, weakens, or reverses. Use this to locate an operating range rather than describing every curve point. |
| Null or uncertain result | State what remains unresolved and how that affects the paper's central answer. Do not turn lack of established improvement into equivalence or add generic future-work prose. |

## Carry the same argument across sections

State contributions as established research advances, not inventories of modules or experiments. Align the title, abstract, introduction, main figures and conclusion around the same central contribution, at the level of detail appropriate to each. Let opening figures or tables expose the comparison that best explains the advance. A proposed framing does not authorize changes to research meaning.

Build Methods around scientific objects and operations. Explain component rationale and settings where needed for interpretation or reproduction, without reconstructing the source tree.

Use Discussion to explain what the combined findings change about the motivating problem. Distinguish observations from proposed explanations.

Derive abstract and conclusion from that argument, integrating material resource requirements, exceptions and uncertainty. Limitations explain specific assumptions and consequences without generic disclaimers. Apply structure and reporting rules for the supplied target outlet.
