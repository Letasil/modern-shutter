"""Build the standalone companion package after building the JavaScript module."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import sys

lab = Path(__file__).resolve().parents[1] / "lab"
with ZipFile(sys.argv[1], "w", ZIP_DEFLATED) as archive:
    for folder in ("custom_components", "editor", "src", "translations", "tests", "scripts"):
        for path in sorted((lab / folder).rglob("*")):
            if path.is_file() and "__pycache__" not in path.parts:
                prefix = "" if folder == "custom_components" else "quellcode/"
                archive.write(path, prefix + str(path.relative_to(lab)))
    for source, target in [("README.md", "README.md"), ("LICENSE", "LICENSE"), ("dist/modern-shutter-lab.js", "www/modern-shutter-lab.js"), ("dist/vorschau.html", "vorschau.html"), ("package.json", "quellcode/package.json")]:
        archive.write(lab / source, target)
