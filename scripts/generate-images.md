# Image Generation Instructions

## Required Binary Image Files

The SVG placeholders have been created, but you need to generate actual binary image files (ICO, PNG, JPG) for production use.

### Option 1: Use Online Tools

1. **Favicon.ico (32×32)**
   - Visit: https://favicon.io/favicon-generator/
   - Use "AHE" text, background #57A0E5, white text
   - Download and save as `public/favicon.ico`

2. **OG Image (1200×630)**
   - Visit: https://www.canva.com/ or https://og-image.vercel.app/
   - Create image with text "AHE Technology — Engineering & Utility Mapping Services"
   - Gradient: #57A0E5 to #1A1A40
   - Save as `public/og.jpg`

3. **Apple Touch Icon (180×180)**
   - Use same design as favicon but 180×180
   - Rounded corners (40px radius)
   - Save as `public/apple-touch-icon.png`

4. **Project Images (1280×720)**
   - Option A: Use Unsplash photos (already configured)
   - Option B: Use https://placeholder.com/ or similar
   - Option C: Use the SVG files as placeholders (convert to JPG)

### Option 2: Use Python/PIL (Recommended for Batch)

```python
from PIL import Image, ImageDraw, ImageFont

# Generate favicon.ico
img = Image.new('RGB', (32, 32), color='#57A0E5')
draw = ImageDraw.Draw(img)
font = ImageFont.truetype("arial.ttf", 20)
draw.text((8, 6), "AHE", fill='white', font=font)
img.save('public/favicon.ico')

# Generate og.jpg (1200×630)
img = Image.new('RGB', (1200, 630), color='#57A0E5')
# Add gradient and text
img.save('public/og.jpg')
```

### Option 3: Convert SVG to PNG/JPG

Use tools like:
- Inkscape (command line)
- ImageMagick
- Online SVG to PNG converters

### Current Status

✅ SVG placeholders created (will work in browsers but not for favicon/apple-touch-icon)
⚠️ Need to generate binary files for production deployment
