from PIL import Image, ImageDraw, ImageFont

size = 512
img = Image.new('RGBA', (size, size), color=(8, 8, 8, 255))
draw = ImageDraw.Draw(img)

try:
    font = ImageFont.truetype("arialbd.ttf", 250)
except IOError:
    font = ImageFont.load_default()

text = "MP"
try:
    bbox = draw.textbbox((0, 0), text, font=font)
    text_x = (size - (bbox[2] - bbox[0])) / 2
    text_y = (size - (bbox[3] - bbox[1])) / 2 - 20
except AttributeError:
    text_x = 100
    text_y = 100

draw.text((text_x, text_y), text, fill=(255, 255, 255, 255), font=font)

bar_height = 40
draw.rectangle([(0, size - bar_height), (size, size)], fill=(232, 0, 13, 255))

icon_path = "src/app/icon.png"
img.save(icon_path, "PNG")

favicon_path = "src/app/favicon.ico"
img.save(favicon_path, format="ICO", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])

print("Successfully generated icon.png and favicon.ico")
