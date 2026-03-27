from PIL import Image
import os

images_dir = "d:\\birthday\\images"
images = sorted([f for f in os.listdir(images_dir) if f.endswith('.jpeg')])

image_info = []
for f in images:
    img = Image.open(os.path.join(images_dir, f))
    width, height = img.size
    ratio = width / height
    image_info.append((f, width, height, ratio))
    print(f"{f}: {width}x{height} (ratio: {ratio:.2f})")

# Sort by aspect ratio
image_info.sort(key=lambda x: x[3])
print("\n--- Sorted by Aspect Ratio ---")
for f, w, h, r in image_info:
    print(f"{f}: {r:.2f}")
