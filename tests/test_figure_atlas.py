"""Offline FigureAtlas contract: lookup, data gaps and editable native exports."""
import json
import shutil
import subprocess
import tempfile
import unittest
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

from eval_support.paths import FIGURES_SKILL_ROOT

ENTRY = FIGURES_SKILL_ROOT / "scripts" / "atlas.cjs"
SVG = "{http://www.w3.org/2000/svg}"
P = "{http://schemas.openxmlformats.org/presentationml/2006/main}"
A = "{http://schemas.openxmlformats.org/drawingml/2006/main}"


@unittest.skipUnless(shutil.which("node"), "The optional offline figure renderer needs Node.js 20+")
class FigureAtlasTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory(prefix="arh-figure-")
        cls.addClassCleanup(cls.tmp.cleanup)
        cls.dir = Path(cls.tmp.name)

    def node(self, *args):
        return subprocess.run(["node", *map(str, args)], cwd=self.dir, encoding="utf-8",
                              capture_output=True, check=True).stdout

    def test_find_and_open_the_original_composition_offline(self):
        self.assertIn("window  ", self.node(ENTRY, "refs", "time", "series"))
        self.assertIn("shift  ", self.node(ENTRY, "refs", "配准"))
        self.assertEqual(len(self.node(ENTRY, "refs").splitlines()), 20)
        out = self.dir / "window.svg"
        self.node(ENTRY, "ref", "window", out)
        root = ET.parse(out).getroot()
        self.assertTrue(root.findall(".//" + SVG + "path"))
        self.assertIn("事件", root.findtext(SVG + "title"))
        self.assertIn("MIT License", root.findtext(SVG + "metadata"))

    def test_native_editable_exports_follow_the_same_authored_source(self):
        source = self.dir / "demo.json"
        self.node(ENTRY, "demo", source)
        doc = json.loads(source.read_text(encoding="utf-8"))
        doc["nodes"][1]["text"] = "Changed after the initial export"
        source.write_text(json.dumps(doc), encoding="utf-8")
        s, p = self.dir / "edited.svg", self.dir / "edited.pptx"
        self.node(ENTRY, "render", source, s)
        self.node(ENTRY, "render", source, p)
        svg = ET.parse(s).getroot()
        self.assertEqual({g.get("data-name") for g in svg.iter(SVG+"g")} & {"offset 20 mm", "offset 60 mm"},
                         {"offset 20 mm", "offset 60 mm"})
        self.assertIn(doc["nodes"][1]["text"], [e.text for e in svg.iter(SVG+"text")])
        with zipfile.ZipFile(p) as z:
            slide = ET.fromstring(z.read("ppt/slides/slide1.xml"))
            self.assertFalse(any(part.startswith("ppt/media/") for part in z.namelist()))
        self.assertIn(doc["nodes"][1]["text"], [e.text for e in slide.iter(A+"t")])
        names = {n.get("name") for n in slide.iter(P+"cNvPr")}
        self.assertTrue({"offset 20 mm", "offset 60 mm", "transmitter triangle"}.issubset(names))
        self.assertGreater(len(list(slide.iter(A+"custGeom"))), 1)

    def test_missing_observation_breaks_trace_and_does_not_become_zero(self):
        program = """
const {canvas,series}=require(process.argv[1]);const c=canvas('test',100,100);
series(c,'data',[[0,0],[1,2],[2,null],[3,0]],{x:0,y:0,w:30,h:20},[0,3],[0,2],'#112233');
console.log(JSON.stringify(c.scene.nodes[0].children));
"""
        nodes = json.loads(self.node("-e", program, ENTRY))
        self.assertEqual([n["type"] for n in nodes], ["path", "ellipse"])
        self.assertEqual(nodes[0]["d"], "M 0 20 L 10 0")
        self.assertEqual(nodes[1]["x"]+nodes[1]["w"]/2, 30)

    def test_reusable_research_glyphs_are_native_and_keep_notice_in_both_formats(self):
        keys = [line.split()[0] for line in self.node(ENTRY, "glyphs").splitlines()]
        self.assertEqual(len(keys), 16)
        # Validate all packaged geometry, including relative source paths normalized at packaging.
        program = """
const {canvas,glyph,svg}=require(process.argv[1]);
for(const key of process.argv.slice(2)){const c=canvas(key,120,120);glyph(c,key,10,10,100);svg(c.scene);}
"""
        self.node("-e", program, ENTRY, *keys)
        for ext in ["svg", "pptx"]:
            out = self.dir / ("gripper."+ext)
            self.node(ENTRY, "glyph", "gripper", out)
            if ext == "svg":
                root = ET.parse(out).getroot()
                self.assertGreater(len(list(root.iter(SVG+"path"))), 0)
                self.assertIn("FigureAtlas contributors", root.findtext(SVG+"metadata"))
            else:
                with zipfile.ZipFile(out) as z:
                    root = ET.fromstring(z.read("ppt/slides/slide1.xml"))
                self.assertTrue(list(root.iter(A+"custGeom")))
                self.assertTrue(any("MIT License" in n.get("descr", "") for n in root.iter(P+"cNvPr")))


if __name__ == "__main__":
    unittest.main()
