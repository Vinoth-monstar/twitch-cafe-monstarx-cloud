"""Optimise photos and embed them in text SVGs for MonstarX's text-only sync."""
import argparse
import base64
import json
import re
from pathlib import Path
from PIL import Image, ImageOps

parser = argparse.ArgumentParser()
parser.add_argument('--source-dir', type=Path, required=True)
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
manifest_path = root / 'src/data/assets.json'
manifest = json.loads(manifest_path.read_text())
names = {
    1: 'client-iced-coffee', 2: 'client-coffee-beans',
    3: 'client-latte-art', 4: 'client-coffee-and-cookie',
    5: 'client-spanish-latte', 6: 'client-sunlit-latte',
    7: 'client-dirty-latte', 8: 'client-latte-and-shadow',
    9: 'client-coffee-preparation', 10: 'client-signature-drink',
    11: 'client-espresso-craft',
}
sources = {}
for source in args.source_dir.glob('*'):
    if source.suffix.lower() not in ['.jpg', '.jpeg', '.png']:
        continue
    match = re.fullmatch(r'product-(\d+)', source.stem, flags=re.IGNORECASE)
    if match and int(match[1]) in names:
        sources[int(match[1])] = source
missing = names.keys() - sources.keys()
if missing:
    parser.error(f'Missing client photographs: {sorted(missing)}')

for index, source in sorted(sources.items()):
    key = names[index]
    image = ImageOps.exif_transpose(Image.open(source)).convert('RGB')
    original = image.size
    image.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
    target = root / 'public/assets' / f'{key}.webp'
    image.save(target, 'WEBP', quality=86, method=6)
    # MonstarX skips binary files during GitHub sync. A self-contained SVG is
    # UTF-8 source, and its embedded WebP preserves these exact photo bytes.
    encoded = base64.b64encode(target.read_bytes()).decode('ascii')
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{image.width}" '
        f'height="{image.height}" viewBox="0 0 {image.width} {image.height}">\n'
        f'<image width="{image.width}" height="{image.height}" '
        f'href="data:image/webp;base64,{encoded}"/>\n'
        '</svg>\n'
    )
    if len(svg.encode('utf-8')) >= 400_000:
        raise ValueError(f'{key}: SVG exceeds MonstarX\'s text-file limit')
    svg_target = target.with_suffix('.svg')
    svg_target.write_text(svg, encoding='utf-8')
    manifest[key] = {
        'src': f'/assets/{key}.svg', 'width': image.width, 'height': image.height,
        'originalWidth': original[0], 'originalHeight': original[1],
        'source': f'Client-supplied coffee photograph: {source.name}',
        'bytes': svg_target.stat().st_size,
    }
# This real crop is bundled; it must not point at a generated placeholder.
manifest['slide2-slide-2']['src'] = '/assets/slide2-slide-2.webp'
manifest_path.write_text(json.dumps(manifest, indent=2) + '\n')
print(f'Imported {len(names)} client photos as self-contained text SVGs; {len(manifest)} assets available.')
