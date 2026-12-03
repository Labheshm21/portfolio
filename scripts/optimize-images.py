"""Create small delivery copies; keep all original portfolio photographs."""
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
output = root / 'public' / 'images'
output.mkdir(parents=True, exist_ok=True)
sources = [
    ('labhesh.png', 'labhesh.webp', 640),
    ('WhatsApp Image 2026-08-23 at 9.14.06 PM.jpeg', 'red-hat.webp', 1200),
    *[(f'IMG-20250928-WA00{n:02d}.jpg', f'event-{n - 8}.webp', 1200) for n in range(9, 13)],
]
for source, target, maximum in sources:
    with Image.open(root / 'src' / 'assets' / source) as original:
        photo = ImageOps.exif_transpose(original).convert('RGB')
        photo.thumbnail((maximum, maximum))
        photo.save(output / target, 'WEBP', quality=82, method=6)
        print(f'{target}: {(output / target).stat().st_size:,} bytes')
