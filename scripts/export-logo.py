"""Export the GitPulse pixel mark as PNG files. Requires Pillow."""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
PIXELS = [(0,2),(0,3),(1,3),(1,4),(2,4),(2,5),(3,5),(3,6),
          (4,4),(4,5),(5,3),(5,4),(6,2),(6,3),(7,1),(7,2),
          (8,0),(8,1),(9,0)]
SIZE = 1024
SCALE = 2

def export(filename, background):
    image = Image.new("RGBA", (SIZE * SCALE, SIZE * SCALE))
    draw = ImageDraw.Draw(image)
    if background:
        draw.rounded_rectangle((0, 0, SIZE*SCALE-1, SIZE*SCALE-1),
                               radius=190*SCALE, fill="#10161c")
    unit = (72 if background else 88) * SCALE
    mark_width, mark_height = 39.3 * unit / 4, 27.3 * unit / 4
    left = (SIZE*SCALE - mark_width) / 2
    top = (SIZE*SCALE - mark_height) / 2
    for index, (x, y) in enumerate(PIXELS):
        x0, y0 = left + x*unit, top + y*unit
        color = "#46e66a" if index % 3 == 0 else "#39d353"
        draw.rounded_rectangle((x0, y0, x0 + .825*unit, y0 + .825*unit),
                               radius=.175*unit, fill=color)
    image.resize((SIZE, SIZE), Image.Resampling.LANCZOS).save(ROOT / "public" / filename)

if __name__ == "__main__":
    export("gitpulse-logo.png", False)
    export("gitpulse-icon.png", True)
