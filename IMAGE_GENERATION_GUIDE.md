# Image Generation Guide for AHE Technology Website

## 📋 Quick Summary

✅ **SVG Placeholder Files Created:**
- `public/favicon.svg` (32×32)
- `public/og.svg` (1200×630)
- `public/apple-touch-icon.svg` (180×180)
- `public/img/project1.svg` (1280×720)
- `public/img/project2.svg` (1280×720)
- `public/img/project3.svg` (1280×720)

⚠️ **Still Need Binary Files:**
- `public/favicon.ico` (32×32 ICO format)
- `public/og.jpg` (1200×630 JPG format)
- `public/apple-touch-icon.png` (180×180 PNG format)

## 🎨 Convert SVG to Binary Formats

### Method 1: Online Converters (Easiest)

1. **Favicon.ico:**
   - Visit: https://favicon.io/favicon-generator/
   - Text: "AHE", Background: #57A0E5, Color: white
   - Or use: https://convertio.co/svg-ico/ (upload `favicon.svg`)

2. **OG Image (og.jpg):**
   - Use Canva: https://www.canva.com/
   - Create 1200×630px design
   - Text: "AHE Technology — Engineering & Utility Mapping Services"
   - Gradient: #57A0E5 → #1A1A40
   - Download as JPG

3. **Apple Touch Icon (apple-touch-icon.png):**
   - Visit: https://convertio.co/svg-png/
   - Upload `apple-touch-icon.svg`
   - Set size: 180×180px
   - Download PNG

### Method 2: Command Line Tools

#### Using ImageMagick (if installed):
```bash
# Convert SVG to ICO
magick convert -background "#57A0E5" -size 32x32 favicon.svg favicon.ico

# Convert SVG to PNG (180×180)
magick convert -resize 180x180 apple-touch-icon.svg apple-touch-icon.png

# Convert SVG to JPG (1200×630)
magick convert -resize 1200x630 og.svg og.jpg
```

#### Using Inkscape (if installed):
```bash
# Export SVG to PNG
inkscape --export-width=180 --export-height=180 --export-filename=apple-touch-icon.png apple-touch-icon.svg

# Export SVG to JPG
inkscape --export-width=1200 --export-height=630 --export-filename=og.jpg og.svg
```

### Method 3: Python Script

Create `scripts/convert-images.py`:
```python
from PIL import Image, ImageDraw, ImageFont
from cairosvg import svg2png
import os

# Convert SVG to PNG
svg2png(url='public/apple-touch-icon.svg', write_to='public/apple-touch-icon.png', output_width=180, output_height=180)
svg2png(url='public/og.svg', write_to='public/og.jpg', output_width=1200, output_height=630)

# Create favicon.ico
img = Image.new('RGB', (32, 32), color='#57A0E5')
draw = ImageDraw.Draw(img)
try:
    font = ImageFont.truetype("arial.ttf", 20)
except:
    font = ImageFont.load_default()
draw.text((8, 6), "AHE", fill='white', font=font)
img.save('public/favicon.ico')
```

Install dependencies: `pip install Pillow cairosvg`

## ✅ Verification Checklist

After generating binary files, verify:
- [ ] `public/favicon.ico` exists (32×32)
- [ ] `public/og.jpg` exists (1200×630)
- [ ] `public/apple-touch-icon.png` exists (180×180)
- [ ] All images display correctly in browser
- [ ] Favicon shows in browser tab
- [ ] OG image previews correctly in social media debuggers

## 📝 Notes

- The SVG files serve as fallbacks and will work in modern browsers
- Binary formats are required for:
  - Favicon support in all browsers
  - Social media preview cards (Facebook, Twitter, LinkedIn)
  - iOS home screen icons
- Current project images use Unsplash placeholders (working fine)
- Replace with real AHE fieldwork photos when available

## 🚀 Current Status

The website will function with SVG placeholders, but for production deployment:
1. Generate binary files using one of the methods above
2. Replace Unsplash URLs with actual project photos
3. Optimize all images for web (compress JPG/PNG)
