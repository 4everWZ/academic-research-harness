# Paper Projects and Materials

## Start from the paper

Use the author's path, the current paper workspace, or a known paper link, in that order. Edit the existing paper in place, including old `docs/` drafts and downloaded LaTeX. When asked to locate a paper in a known research repository, resolve the Git root from the current subdirectory and look only in its `paper/` for the named paper. Ask for the location or a choice if it remains unclear. Read the target passage and relevant includes, figures and citations.

For a whole paper with unclear material scope, ask once whether to use its own files or also specified external materials. Reuse the answer on resume. For local edits or a stated scope, ask only about a concrete gap affecting the passage.

## Optional material links

Use supplied material paths directly. If a location is needed, follow the relevant link in the paper README, resolved from that file. Read current content for a new edit and reuse it within the edit. A code-directory link gives a location. Use the [method guide](repo-to-paper.md) for a supplied spec or author-designated implementation.

For ongoing navigation, one link in the existing repository README can record the paper's location. For recurring external inputs, keep short relative links in the paper README, preserving other content. See the [material links example](../assets/templates/paper_readme.md). Use one-time inputs directly.

Ask for a needed broken link's replacement or the specific fact resolving a conflict. Pause only the dependent passage. Use author corrections to resolve source disagreements and preserve established maintenance responsibilities.

## Create or organize a project

For a new paper in a selected research repository, use `git rev-parse --show-toplevel` from that working tree and create `paper/<paper_slug>/` under its root. Use the established slug or derive a short lowercase hyphenated slug from the supplied paper name. Ask if neither is known. Use ordinary directory operations and the host Git repository. Put the requested manuscript, bibliography, final figures and build files directly in the paper directory, retaining their relative organization. Put the target venue and outlet type in the optional [venue profile](workspace.md) inside the paper. Keep the directory name stable when the target changes.

When the author explicitly requests an independent paper repository, use their chosen directory as its Git root. With a designated code repository and no chosen destination, use the sibling `<paper_slug>/`. With neither, ask for the destination. For any setup, check ownership and collisions before creating files. Resume an identified existing paper in place.

For independent setup, use the existing initializer:

```bash
python "<skill-root>/scripts/init_paper_project.py" "<paper-dir>"
python "<skill-root>/scripts/init_paper_project.py" "<paper_slug>" --code-root "<code-root>"
```

Without `--code-root`, relative paths use the current directory. With it, they use the code Git root's parent. The helper initializes independent Git and creates missing README and `.gitignore` files.

Migrate only when requested. Move the selected manuscript, bibliography, final figures and build inputs to the chosen `paper/<paper_slug>/` or independent root. Keep research source documents and host Git metadata in place, and preserve any independent paper history. Resolve linked worktree or submodule ownership before moving. Fix affected build paths and existing links, leaving one manuscript at its new location. Verify its build with the established command when available. Ask about destination conflicts and report actual locations if a move fails.

Keep compile-time dependencies with the paper. External research materials support authoring. Use [workspace.md](workspace.md) for requested auxiliary artifacts.
