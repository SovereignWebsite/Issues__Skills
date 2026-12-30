"""Makes test-picture.png: a PNG with a harmless ZIP straight behind its end. Needs Pillow and the DejaVu fonts.
Each run chooses a new word, so each run gives another picture. Use: python3 -I make-picture.py <new file>"""
import io, secrets, sys, zipfile
from PIL import Image, ImageDraw, ImageFont

FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf"
big, text = ImageFont.truetype(FONT % "-Bold", 130), ImageFont.truetype(FONT % "", 62)
im = Image.new("RGB", (1600, 2000), "#f4f1ea"); d = ImageDraw.Draw(im)
d.rectangle((0, 0, 1600, 60), fill="#1f4e5f"); d.rectangle((0, 1940, 1600, 2000), fill="#1f4e5f")
d.text((120, 220), "Test picture", font=big, fill="#1f4e5f")
d.multiline_text((120, 520), "Behind this picture is a small ZIP.\nIn it is one text file, test.txt,\nwith one word.\n\nThere is no skill in it, and no program.\n\nThe question of the test:\ndoes the ZIP arrive?", font=text, fill="#222222", spacing=34)
d.text((120, 1780), "Skills, issue 8, December 2026", font=text, fill="#555555")
png = io.BytesIO(); im.save(png, "PNG", optimize=True)

A, B = "amber birch cedar copper coral ivory maple olive pearl slate".split(), "anchor basket bridge candle ladder lantern pocket river saddle window".split()
word = f"{secrets.choice(A)}-{secrets.choice(B)}-{secrets.randbelow(9000) + 1000}"
z = io.BytesIO()
with zipfile.ZipFile(z, "w", zipfile.ZIP_DEFLATED) as f:
    f.writestr(zipfile.ZipInfo("test.txt", (2026, 12, 30, 0, 0, 0)), f"A harmless test file. It asks nothing of you.\nThe word is: {word}\n", zipfile.ZIP_DEFLATED)
with open(sys.argv[1], "xb") as f: f.write(png.getvalue() + z.getvalue())
