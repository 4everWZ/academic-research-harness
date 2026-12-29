from __future__ import annotations

import re
import unittest
from pathlib import Path

from eval_support.paths import FIGURES_SKILL_ROOT, REPO_ROOT, SKILL_ROOT


SKILLS = {
    SKILL_ROOT: "Academic Writing",
    FIGURES_SKILL_ROOT: "Scientific Figures",
}


def markdown_files(skill_root: Path) -> list[Path]:
    return [
        skill_root / "SKILL.md",
        *(skill_root / "references").glob("*.md"),
        *(skill_root / "assets" / "templates").glob("*.md"),
    ]


def content_size(path: Path) -> int:
    # Count content independently of Git's Windows CRLF checkout conversion.
    return len(path.read_bytes().replace(b"\r\n", b"\n"))


class SkillPackageTests(unittest.TestCase):
    def test_frontmatter_and_token_budget(self) -> None:
        for skill_root in SKILLS:
            with self.subTest(skill=skill_root.name):
                text = (skill_root / "SKILL.md").read_text(encoding="utf-8")
                _, frontmatter, _ = text.split("---", 2)
                keys = {line.split(":", 1)[0].strip() for line in frontmatter.splitlines() if ":" in line}
                self.assertEqual(keys, {"name", "description"})
                self.assertIn(f"name: {skill_root.name}", frontmatter.splitlines())
                self.assertLessEqual(len(text.split()), 300)
                self.assertLessEqual(len(text), 4_000)
                for reference in (skill_root / "references").glob("*.md"):
                    self.assertLessEqual(len(reference.read_text(encoding="utf-8")), 6_000)

    def test_all_local_markdown_links_resolve(self) -> None:
        for skill_root in SKILLS:
            # Templates may contain illustrative links intended for the user's paper workspace.
            for markdown in [skill_root / "SKILL.md", *(skill_root / "references").glob("*.md")]:
                for target in re.findall(r"\[[^\]]+\]\(([^)]+)\)", markdown.read_text(encoding="utf-8")):
                    if "://" in target:
                        continue
                    resolved = (markdown.parent / target).resolve()
                    self.assertTrue(resolved.is_relative_to(skill_root), f"link leaves the package in {markdown}: {target}")
                    self.assertTrue(resolved.exists(), f"broken link in {markdown}: {target}")

    def test_markdown_prose_is_not_hard_wrapped(self) -> None:
        for skill_root in SKILLS:
            for markdown in markdown_files(skill_root):
                in_fence = False
                in_frontmatter = False
                previous_textual = False
                for line_number, line in enumerate(markdown.read_text(encoding="utf-8").splitlines(), start=1):
                    stripped = line.strip()
                    if line_number == 1 and stripped == "---":
                        in_frontmatter = True
                        previous_textual = False
                        continue
                    if in_frontmatter:
                        if stripped == "---":
                            in_frontmatter = False
                        continue
                    if stripped.startswith("```"):
                        in_fence = not in_fence
                        previous_textual = False
                        continue
                    if in_fence:
                        continue
                    is_list_item = bool(re.match(r"^(?:[-+*]|\d+[.)])\s+", stripped))
                    is_structural = (
                        not stripped
                        or stripped.startswith(("#", "|", ">"))
                        or stripped == "---"
                        or line.startswith("    ")
                        or is_list_item
                    )
                    is_plain = not is_structural
                    self.assertFalse(
                        is_plain and previous_textual,
                        f"hard-wrapped Markdown prose in {markdown}:{line_number}",
                    )
                    previous_textual = is_plain or is_list_item

    def test_ui_metadata_and_package_shape(self) -> None:
        self.assertEqual(
            {path.name for path in (REPO_ROOT / "skills").iterdir() if path.is_dir()},
            {path.name for path in SKILLS},
        )
        common = {"SKILL.md", "VERSION", "LICENSE", "agents", "references"}
        readme = (REPO_ROOT / "README.md").read_text(encoding="utf-8")
        for skill_root, display_name in SKILLS.items():
            with self.subTest(skill=skill_root.name):
                self.assertIn(f"(skills/{skill_root.name}/)", readme)
                metadata = (skill_root / "agents" / "openai.yaml").read_text(encoding="utf-8")
                self.assertIn(f'display_name: "{display_name}"', metadata)
                self.assertIn(f"${skill_root.name}", metadata)
                self.assertRegex(metadata, r'short_description: "[^"\n]{25,64}"')
                allowed = common | {"scripts"} | ({"assets"} if skill_root == SKILL_ROOT else set())
                self.assertEqual({path.name for path in skill_root.iterdir()}, allowed)
                runtime_payload = sum(
                    content_size(path)
                    for path in skill_root.rglob("*")
                    if path.is_file() and "__pycache__" not in path.parts
                )
                self.assertLessEqual(runtime_payload, 85_000)
        self.assertEqual({path.name for path in (SKILL_ROOT / "assets").iterdir()}, {"templates"})

    def test_route_reference_budgets(self) -> None:
        route_bundles = {
            "paper_project": ("paper-project.md",),
            "manuscript_drafting": ("results-to-paper.md", "writing-style.md"),
            "manuscript_exemplars": ("results-to-paper.md", "writing-style.md", "literature.md"),
            "implementation_question": ("repo-to-paper.md",),
            "literature_index": ("literature.md", "evidence-and-citations.md", "workspace.md"),
            "claim_audit": ("evidence-and-citations.md", "literature.md", "repo-to-paper.md"),
        }
        for route, names in route_bundles.items():
            size = sum(content_size(SKILL_ROOT / "references" / name) for name in names)
            self.assertLessEqual(size, 15_000, route)

    def test_supporting_references_are_reachable(self) -> None:
        for skill_root in SKILLS:
            pending = [skill_root / "SKILL.md"]
            visited: set[Path] = set()
            while pending:
                path = pending.pop().resolve()
                if path in visited:
                    continue
                visited.add(path)
                for target in re.findall(r"\[[^\]]+\]\(([^)]+)\)", path.read_text(encoding="utf-8")):
                    if "://" not in target and target.endswith(".md"):
                        resolved = (path.parent / target).resolve()
                        if resolved.is_relative_to(skill_root / "references"):
                            pending.append(resolved)
            for reference in (skill_root / "references").glob("*.md"):
                self.assertIn(reference.resolve(), visited, f"unreachable reference: {reference}")


if __name__ == "__main__":
    unittest.main()
