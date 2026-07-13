# Image Optimization Guide - Day 17

## Quick Reference

### Target File Sizes
- Hero images: 150-350 KB
- Product/project images: 60-150 KB
- Profile photos: 30-80 KB
- Thumbnails: 15-40 KB
- Icons: Use SVG or inline (< 5 KB)

### Recommended Tools

**Online (Easiest)**:
- Squoosh.app - Google's free optimizer
- TinyPNG.com - PNG/JPEG compression
- CloudConvert.com - Format conversion

**Offline**:
- ImageOptim (Mac)
- FileOptimizer (Windows)
- GIMP (all platforms)

**Command Line**:
```bash
# Resize image
convert input.jpg -resize 800 output.jpg

# Convert to WebP
cwebp -q 80 input.jpg -o output.webp

# Compress JPEG
jpegoptim --max=80 input.jpg
```

## Step-by-Step Workflow

### Step 1: Resize

Before compressing, resize to maximum needed dimensions:

**Typical Sizes**:
- Desktop hero: 1600px wide
- Tablet: 1000px wide
- Mobile: 600px wide
- Profile photos: 300-400px
- Project thumbnails: 400-600px

**How to Resize**:
1. Open image in image editor
2. Image → Scale/Resize
3. Set width to target size
4. Maintain aspect ratio
5. Export/Save

### Step 2: Choose Format

**JPEG** - For photos:
- Best for photographs with many colors
- Good compression, small files
- No transparency
- Use 70-80% quality

**PNG** - For graphics:
- Best for logos, graphics, simple images
- Supports transparency
- Larger than JPEG for photos
- Use 8-bit PNG when possible

**WebP** - Modern format:
- 25-35% smaller than JPEG
- Supports transparency
- Use with JPEG fallback
- Quality 75-85%

**SVG** - For icons/logos:
- Vector format (scales perfectly)
- Very small file size
- Can inline in HTML
- Best for simple graphics

### Step 3: Compress

**Online Tools**:
1. Go to TinyPNG.com or Squoosh.app
2. Upload your image
3. Download compressed version
4. Check file size (should be 60-80% smaller)

**VS Code Extension**:
1. Install "Minify" or "Image Optimizer"
2. Right-click image file
3. Select "Minify" or "Optimize"

**Command Line**:
```bash
# JPEG optimization
jpegoptim --max=80 image.jpg

# PNG optimization
optipng -o5 image.png

# WebP conversion
cwebp -q 80 image.jpg -o image.webp
```

### Step 4: Create Responsive Versions

Create multiple sizes for different devices:

**Example: Project Image**
- Small (mobile): 400px wide → project-small.jpg (45 KB)
- Medium (tablet): 800px wide → project-medium.jpg (120 KB)
- Large (desktop): 1200px wide → project-large.jpg (220 KB)

**Use in HTML**:
```html
<img src="project-large.jpg"
     srcset="project-small.jpg 400w,
             project-medium.jpg 800w,
             project-large.jpg 1200w"
     sizes="(max-width: 768px) 100vw, 50vw"
     alt="Project screenshot"
     width="1200"
     height="800">
```

### Step 5: WebP with Fallback

For maximum optimization, provide WebP with JPEG fallback:

```html
<picture>
  <source srcset="image.webp" type="image/webp">
  <img src="image.jpg" alt="Description" width="800" height="600">
</picture>
```

### Step 6: Add Loading Attributes

```html
<!-- Above the fold: NO lazy loading -->
<img src="hero.jpg" alt="Hero" width="1600" height="800">

<!-- Below the fold: YES lazy loading -->
<img src="project.jpg" 
     alt="Project" 
     width="800" 
     height="600"
     loading="lazy">
```

## Real-World Example

### Before Optimization
- Original camera photo: 4.2 MB (4000x3000 PNG)
- Load time: 8-12 seconds on 4G

### After Optimization
1. Resize to 1200px wide
2. Convert PNG → JPEG
3. Compress to 70% quality
4. Create WebP version
5. Add width/height attributes
6. Add lazy loading (if below fold)

**Result**: 
- JPEG: 145 KB (97% smaller!)
- WebP: 95 KB (98% smaller!)
- Load time: 0.3-0.5 seconds

## Quality Settings Guide

### JPEG Quality
- 100%: Perfect quality, huge file (don't use)
- 90%: Excellent quality, large file
- 80%: Great quality, good file size ✅ **RECOMMENDED**
- 70%: Good quality, small file ✅ **RECOMMENDED**
- 60%: Acceptable quality, very small file
- 50%: Noticeable quality loss (avoid)

### WebP Quality
- 85%: Excellent quality, good file size ✅ **RECOMMENDED**
- 80%: Great quality, smaller file ✅ **RECOMMENDED**
- 75%: Good quality, very small file
- 70%: Acceptable quality, tiny file

**Rule of Thumb**: Start at 80% for JPEG, 80% for WebP. Adjust down if file still too large.

## Common Mistakes

### ❌ Don't Do This

1. **Using PNG for photos**
   ```html
   <!-- 2.5 MB! -->
   <img src="photo.png">
   ```

2. **No width/height**
   ```html
   <!-- Causes layout shift -->
   <img src="photo.jpg" alt="Photo">
   ```

3. **Lazy loading above fold**
   ```html
   <!-- Hero loads slowly! -->
   <img src="hero.jpg" loading="lazy">
   ```

4. **No compression**
   ```html
   <!-- 4 MB straight from camera -->
   <img src="IMG_1234.jpg">
   ```

### ✅ Do This Instead

1. **JPEG for photos**
   ```html
   <!-- 120 KB optimized -->
   <img src="photo.jpg">
   ```

2. **Always include dimensions**
   ```html
   <!-- No layout shift -->
   <img src="photo.jpg" alt="Photo" width="800" height="600">
   ```

3. **Lazy load below fold only**
   ```html
   <!-- Fast hero, lazy below -->
   <img src="hero.jpg" alt="Hero" width="1600" height="900">
   <img src="project.jpg" alt="Project" width="800" height="600" loading="lazy">
   ```

4. **Always compress**
   ```html
   <!-- 145 KB compressed -->
   <img src="photo-optimized.jpg">
   ```

## Testing Your Optimization

### Check File Sizes
```bash
ls -lh images/
```

Look for:
- Hero images: < 350 KB
- Content images: < 150 KB
- Profile photos: < 80 KB

### Run Lighthouse
1. Open DevTools (F12)
2. Go to Lighthouse tab
3. Generate report
4. Check "Properly size images"
5. Check "Efficiently encode images"
6. Check "Defer offscreen images"

### Visual Comparison
Open both versions side-by-side:
- Can you see the difference?
- If images look identical, optimization succeeded!
- If compressed looks bad, increase quality setting

### Load Time Test
1. Open DevTools Network tab
2. Disable cache
3. Refresh page
4. Look at image load times
5. Target: < 500ms per image

## Keyboard Shortcuts Saved Me Time

- **Squoosh.app**: Drag & drop, adjust quality slider, download
- **TinyPNG.com**: Drag & drop multiple images, download all
- **ImageOptim (Mac)**: Drag & drop folder, wait, done

## Emergency Quick Fixes

**Portfolio due in 1 hour and images too large?**

1. Go to TinyPNG.com
2. Drag all images at once
3. Download compressed versions
4. Replace originals
5. Add width/height to HTML
6. Add loading="lazy" to images below first screen
7. Done! (Should get you to 80-90 Lighthouse score)

## Success Criteria

Your images are optimized when:
- [ ] All photos under 200 KB
- [ ] All images have width/height
- [ ] Below-fold images lazy loaded
- [ ] Lighthouse shows no image warnings
- [ ] Page loads in under 3 seconds
- [ ] Images look good (no visible quality loss)

**Target: 90+ Lighthouse Performance Score**
