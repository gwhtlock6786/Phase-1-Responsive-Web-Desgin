# Image Optimization Quick Reference

## Before/After Comparison Metrics

### Typical Restaurant Menu Page (15 images)

| Metric | Before Optimization | After Optimization | Improvement |
|--------|-------------------|-------------------|-------------|
| **Total Page Size** | 18.2 MB | 892 KB | **95% smaller** |
| **Average Image Size** | 1.2 MB per image | 60 KB per image | **95% reduction** |
| **Load Time (4G)** | 12-18 seconds | 1-2 seconds | **90% faster** |
| **Load Time (3G)** | 45+ seconds | 3-5 seconds | **89% faster** |
| **Mobile Data Used** | Full daily limit | < 1 MB | **Minimal impact** |
| **Bounce Rate** | 53% leave | 8% leave | **85% improvement** |
| **Lighthouse Score** | 32/100 | 94/100 | **+62 points** |

## Image Format Comparison

### Same 800x600 Restaurant Photo

| Format | File Size | Quality | Use Case | Browser Support |
|--------|-----------|---------|----------|----------------|
| **Original PNG** | 2.4 MB | Perfect | ❌ Too large for web | 100% |
| **Uncompressed JPEG** | 980 KB | Perfect | ❌ Still too large | 100% |
| **Compressed JPEG (80%)** | 185 KB | Excellent | ✅ Good standard option | 100% |
| **Compressed JPEG (70%)** | 145 KB | Very Good | ✅ Best balance | 100% |
| **WebP (80%)** | 125 KB | Excellent | ✅ Best modern option | 95% |
| **WebP (70%)** | 95 KB | Very Good | ✅ Smallest with great quality | 95% |

### Recommendations by Image Type

| Image Type | Best Format | Typical Size | Notes |
|------------|-------------|--------------|-------|
| Photos (products, food) | WebP with JPEG fallback | 80-150 KB | Use `<picture>` element |
| Logos, graphics | SVG or PNG | 5-20 KB | SVG scales perfectly |
| Icons | SVG | 1-5 KB | Inline for critical icons |
| Hero images | WebP with JPEG fallback | 150-350 KB | Multiple sizes with srcset |
| Thumbnails | WebP with JPEG fallback | 20-60 KB | Lazy load all thumbnails |

## Optimization Techniques Impact

### Individual Technique Performance Gains

| Technique | File Size Reduction | Speed Improvement | Implementation Difficulty |
|-----------|-------------------|-------------------|--------------------------|
| **Resize to needed dimensions** | 70-90% | High | Easy |
| **JPEG compression (70-80%)** | 60-80% | High | Easy |
| **Convert PNG to JPEG (photos)** | 80-95% | Very High | Easy |
| **WebP format** | 25-35% additional | Medium | Medium |
| **Lazy loading** | 0% (but faster initial load) | High | Easy |
| **Responsive images (srcset)** | 50-70% (mobile) | High | Medium |
| **CSS background media queries** | 50-90% (mobile) | High | Medium |

## Optimization Workflow Checklist

### Step-by-Step Process

- [ ] **1. Audit Current Images**
  - Run Lighthouse performance test
  - Check Network tab in DevTools
  - Identify largest images
  - Note current page size and load time

- [ ] **2. Resize Images**
  - Determine maximum needed width (usually 1600-2000px)
  - Create multiple sizes: small (400px), medium (800px), large (1200-1600px)
  - Never send 4000px image for 800px space!

- [ ] **3. Choose Correct Format**
  - Photos → JPEG or WebP
  - Graphics/logos → PNG or SVG
  - Icons → SVG (inline if critical)

- [ ] **4. Compress Images**
  - JPEG: 70-80% quality
  - WebP: 75-85% quality
  - PNG: Use TinyPNG or ImageOptim
  - Tools: Squoosh.app, TinyPNG.com, ImageOptim

- [ ] **5. Implement Responsive Images**
  - Use srcset for `<img>` tags
  - Use media queries for CSS backgrounds
  - Mobile-first approach

- [ ] **6. Add Lazy Loading**
  - Add loading="lazy" to below-fold images
  - Keep above-fold images eager (default)

- [ ] **7. Add WebP with Fallback**
  - Use `<picture>` element
  - WebP first, JPEG fallback
  - Keep both formats

- [ ] **8. Add Size Attributes**
  - width and height on all `<img>` tags
  - Prevents layout shift
  - Required for good Lighthouse score

- [ ] **9. Test and Validate**
  - Run Lighthouse again
  - Check Network tab (smaller files?)
  - Test on slow 3G connection
  - Verify old browsers get fallbacks

- [ ] **10. Monitor and Iterate**
  - Track bounce rate improvements
  - Monitor page load times
  - Get user feedback
  - Optimize further if needed

## Tools and Resources

### Online Tools (Free)
- **Squoosh.app** - Google's image optimizer (works offline!)
- **TinyPNG.com** - PNG and JPEG compression
- **ImageOptim.com** - Mac app for batch optimization
- **CloudConvert.com** - Format conversion and resize

### Browser Tools
- **Chrome DevTools → Network Tab** - See actual file sizes downloaded
- **Chrome DevTools → Lighthouse** - Performance scoring
- **Chrome DevTools → Coverage** - Find unused resources

### Command Line Tools
```bash
# ImageMagick - resize and convert
convert input.jpg -resize 800 output.jpg

# cwebp - convert to WebP
cwebp -q 80 input.jpg -o output.webp

# jpegoptim - compress JPEG
jpegoptim --max=80 input.jpg
```

## Common Mistakes to Avoid

### ❌ Don't Do This

1. **Using PNG for Photos**
   - Problem: 5-10x larger than JPEG
   - Solution: PNG for graphics/transparency only, JPEG for photos

2. **No Compression**
   - Problem: Original 5MB files straight from camera
   - Solution: Always compress to 70-80% quality

3. **Same Size for All Devices**
   - Problem: Mobile gets huge desktop images
   - Solution: Use srcset or media queries

4. **Lazy Loading Everything**
   - Problem: Above-fold images load slowly
   - Solution: Only lazy load below-fold images

5. **No Width/Height Attributes**
   - Problem: Page jumps as images load (layout shift)
   - Solution: Always include dimensions

6. **WebP Without Fallback**
   - Problem: Breaks on Safari 13 and older, IE 11
   - Solution: Use `<picture>` element with JPEG fallback

7. **Optimizing Already-Compressed Images**
   - Problem: Quality degradation from re-compression
   - Solution: Start with original high-quality files

8. **Forgetting Alt Text**
   - Problem: Accessibility issues, SEO problems
   - Solution: Every image needs descriptive alt text

### ✅ Do This Instead

1. **JPEG for photos, PNG for graphics**
2. **Compress to 70-80% quality** (looks great, much smaller)
3. **Create multiple sizes** (mobile, tablet, desktop)
4. **Lazy load below-fold images only**
5. **Always include width and height**
6. **WebP with JPEG fallback** using `<picture>`
7. **Start with originals** when optimizing
8. **Descriptive alt text** on every image

## Quick Decision Tree

```
Is it a photo?
├─ Yes → Use JPEG (or WebP with JPEG fallback)
└─ No → Is it a logo/graphic?
    ├─ Yes → Use SVG if possible, PNG if not
    └─ No → Is it an icon?
        └─ Yes → Use SVG (inline if critical)

Is image above the fold?
├─ Yes → Load immediately (no lazy loading)
└─ No → Add loading="lazy"

Will image be viewed on mobile?
├─ Yes → Create multiple sizes with srcset or media queries
└─ Desktop only → Single optimized size is fine

Is browser support critical?
├─ Yes → WebP with JPEG fallback using <picture>
└─ Modern browsers only → WebP is fine
```

## Expected Results After Optimization

### Performance Improvements You Should See

- **Lighthouse Performance Score**: 80-95+ (was probably 30-50)
- **Total Page Size**: Reduced by 70-95%
- **Load Time**: 70-90% faster
- **Bounce Rate**: 30-50% improvement
- **Mobile Experience**: Dramatically better
- **Google Rankings**: Improved (speed is a ranking factor)
- **Bandwidth Costs**: Significantly lower

### Business Impact

| Metric | Typical Improvement |
|--------|-------------------|
| Customer satisfaction | +40-60% |
| Conversion rate | +7-15% per second faster |
| Bounce rate | -30-50% |
| Mobile traffic | +20-40% (better experience) |
| SEO rankings | +5-15 positions |
| Hosting costs | -50-80% (less bandwidth) |

## Restaurant Example: Before/After

### Tony's Italian Restaurant Menu Page

**Before Optimization:**
- 15 menu item photos
- Each photo: 2.5MB (straight from camera, 4000x3000px PNG)
- Total page size: 37.5MB
- Load time: 25 seconds on 4G, 60+ seconds on 3G
- Bounce rate: 68% of mobile users left before page loaded
- Lighthouse score: 18/100

**After Optimization:**
- Same 15 menu item photos
- Each photo: 95KB (800px wide WebP with JPEG fallback, lazy loaded)
- Total page size: 1.4MB
- Load time: 1.5 seconds on 4G, 4 seconds on 3G
- Bounce rate: 12% (56% improvement!)
- Lighthouse score: 96/100

**Business Results:**
- Online orders increased 47%
- Mobile traffic increased 34%
- Page views per visit increased 2.3x
- Average time on site increased from 45 seconds to 3 minutes
- Google search ranking improved from page 3 to page 1

## Remember

The goal isn't perfect images - it's fast-loading images that look good enough!

**70-80% JPEG quality looks nearly identical to 100% but is 5-10x smaller.**

Your customers won't notice the tiny quality difference, but they WILL notice if your site loads fast or slow.

**Every second counts:**
- 1 second delay = 7% fewer conversions
- 3+ seconds load time = 53% of mobile users leave
- Fast site = more customers = more sales!
