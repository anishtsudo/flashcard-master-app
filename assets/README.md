# Assets Directory

This directory should contain your app's visual assets.

## Required Files for App Store Deployment

Create the following image files:

### 1. icon.png
- Size: 1024x1024 pixels
- Format: PNG
- Description: Main app icon shown on the home screen
- Requirements:
  - No transparency
  - Square shape
  - High quality, recognizable design
  - Should look good at small sizes

### 2. splash.png
- Size: 2048x2048 pixels (or larger)
- Format: PNG
- Description: Shown when the app is launching
- Requirements:
  - Center your logo/design
  - Background color should match splash.backgroundColor in app.json (#6366f1)
  - Keep important content in the center safe area

### 3. adaptive-icon.png
- Size: 1024x1024 pixels
- Format: PNG
- Description: Used for Android adaptive icons
- Requirements:
  - Important content should be in the center circle
  - Safe area: inner 66% diameter

### 4. favicon.png
- Size: 48x48 pixels (or larger)
- Format: PNG
- Description: Used for web version
- Requirements:
  - Simple, recognizable at small size

## Design Tips

1. **Keep it simple**: Icons should be recognizable even at small sizes
2. **Use solid colors**: Avoid gradients that might not render well at all sizes
3. **Test on device**: Always check how your icon looks on an actual device
4. **Follow guidelines**: Review Apple's Human Interface Guidelines for icon design
5. **No text**: Avoid using text in icons (it becomes unreadable at small sizes)

## Icon Ideas for FlashCard Master

- A stack of cards with a lightbulb
- An open book with a star
- A brain symbol
- Overlapping cards in a fan shape
- A simple "FC" monogram with a modern design

## Tools for Creating Icons

- **Figma** (free, web-based)
- **Sketch** (Mac only, paid)
- **Adobe Illustrator** (paid)
- **Canva** (free templates available)
- **Icon generators** (search for "app icon generator")

## Quick Start

If you need placeholder icons to test with:

1. Create a simple 1024x1024 image with a solid color background
2. Add a simple shape or letter in the center
3. Export as PNG
4. Copy to all required filenames

Once your app is working, you can invest time in professional icon design.

