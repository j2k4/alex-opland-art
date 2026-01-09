import os
import json

image_dir = "public/images"
output_file = "public/artworks.json"

artworks = []
try:
    files = sorted([f for f in os.listdir(image_dir) if f.startswith("oplandart-") and f.endswith(".jpg")])
    # sort by number
    files.sort(key=lambda x: int(x.split('-')[1].split('.')[0]))
except FileNotFoundError:
    print(f"Directory {image_dir} not found. Running from {os.getcwd()}")
    exit(1)

for i, filename in enumerate(files):
    art_id = f"artwork-{i+1:03d}"
    # Extract number from oplandart-X.jpg
    art_num = filename.split('-')[1].split('.')[0]
    artwork = {
        "id": art_id,
        "title": f"Untitled Artwork {art_num}",
        "medium": "Mixed Media",
        "dimensions": "Variable",
        "price": "Inquire",
        "description": "Original artwork by Alex Opland.",
        "image": f"/images/{filename}",
        "available": True
    }
    artworks.append(artwork)

with open(output_file, 'w') as f:
    json.dump(artworks, f, indent=2)

print(f"Generated {len(artworks)} artworks in {output_file}")
