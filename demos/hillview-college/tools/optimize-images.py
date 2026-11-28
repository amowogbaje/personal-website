"""Optimise site photos. Usage: python3 tools/optimize-images.py path/to/originals
Reads every jpg/jpeg/png/jfif in the folder and writes optimised JPG + WebP into ../images/
Filenames are kept (hero-campus, secondary, science-lab, library, classroom, assembly, sports, principal)."""
import sys, pathlib
from PIL import Image, ImageOps
src = pathlib.Path(sys.argv[1]); out = pathlib.Path(__file__).resolve().parent.parent / 'images'
W = {'hero-campus': 1200, 'principal': 700}
for f in sorted(src.iterdir()):
    if f.suffix.lower() not in ('.jpg', '.jpeg', '.png', '.jfif'): continue
    name = f.stem.lower(); w = W.get(name, 1000)
    im = ImageOps.exif_transpose(Image.open(f)).convert('RGB'); im.thumbnail((w, w))
    im.save(out / f'{name}.jpg', quality=68, optimize=True, progressive=True)
    im.save(out / f'{name}.webp', quality=68, method=6)
    print(name, im.size, (out / f'{name}.webp').stat().st_size // 1024, 'KB webp')
