# Performance Optimization Reference - Day 17

**Target Audience**: Justice-impacted students, zero tech experience
**Reading Level**: 8th grade
**Topic**: Web Performance Optimization

---

## 🎯 Quick Navigation
- [Image Optimization](#image-optimization)
- [Lazy Loading](#lazy-loading)
- [Modern Image Formats](#modern-image-formats)
- [CSS/HTML Minification](#csshtml-minification)
- [Render-Blocking Resources](#render-blocking-resources)
- [Lighthouse Performance Audit](#lighthouse-performance-audit)
- [Performance Metrics](#performance-metrics)

---

## ⚡ Why Performance Matters

**Service Industry Analogy**: Think about waiting for your food at a restaurant:
- **Fast service (< 2 seconds)**: Customers are happy and come back
- **Slow service (> 3 seconds)**: Customers get impatient and leave
- **Very slow (> 5 seconds)**: 53% of mobile users abandon the site

**Website Performance Works the Same Way**:
- Fast websites = Happy users = More visitors = Better experience
- Slow websites = Frustrated users = Lost opportunities

---

## 📸 Image Optimization

### What Is It?
Making images smaller file size without losing quality so pages load faster.

### Why It Matters
- **Unoptimized images** = Slow websites (images are usually 60-80% of page weight)
- **Optimized images** = Fast loading = Happy users

### How To Optimize
1. **Resize**: Don't upload 4000px wide when you only need 800px
2. **Compress**: Remove unnecessary data (like reducing meal portions to just what's needed)
3. **Choose Right Format**: WebP for photos, SVG for logos
4. **Lazy Load**: Only load images when user scrolls to them

### Target File Sizes
| Image Type | Target Size | Example |
|------------|-------------|---------|
| Hero/Banner | < 200KB | Main page image |
| Content Images | < 100KB | Blog photos |
| Icons/Thumbnails | < 50KB | Small graphics |
| Logos | < 20KB | Company logo |

### Example: Before vs After

**❌ Before Optimization**:
```html
<!-- 2.5MB image, takes 8 seconds to load on slow connection -->
<img src="hero-photo.jpg" alt="Restaurant interior">
```

**✅ After Optimization**:
```html
<!-- 120KB image, loads in < 1 second -->
<img src="hero-photo-optimized.webp"
     alt="Restaurant interior"
     loading="lazy"
     width="1200"
     height="800">
```

**Result**: 20x smaller file, 8x faster loading!

### Common Mistakes
| ❌ Mistake | ✅ Fix |
|-----------|--------|
| Uploading phone photos directly (3-5MB) | Resize and compress first (< 200KB) |
| Using PNG for photos | Use WebP or JPG for photos |
| Not specifying width/height | Always add dimensions to prevent layout shift |
| Loading all images at once | Use `loading="lazy"` for below-fold images |

### Service Industry Analogy
**Meal Prep = Image Optimization**:
- **Raw ingredients** (huge files) need prep before serving
- **Trimming fat** = Removing unnecessary data (compression)
- **Right portions** = Right dimensions (resizing)
- **Plating efficiently** = Delivering quickly (format optimization)

💡 **Pro Tip**: Optimize images BEFORE adding them to your website. It's like prepping ingredients before the dinner rush!

---

## 🔄 Lazy Loading

### What Is It?
Loading images only when they're about to be visible on the screen (like bringing food to tables as they're seated, not all at once).

### Why It Matters
- **Without lazy loading**: Browser loads ALL images immediately = slow initial load
- **With lazy loading**: Browser loads visible images first = fast initial load

### How To Use It

**Simple Method** (HTML attribute):
```html
<img src="photo.jpg" alt="Description" loading="lazy">
```

**When To Use Lazy Loading**:
- ✅ Images below the fold (not visible without scrolling)
- ✅ Gallery images
- ✅ Blog post images
- ❌ Hero/banner images (above the fold - need to load immediately)
- ❌ Critical UI images

### Example: Restaurant Menu Site

**❌ Bad Practice**:
```html
<!-- All 50 menu photos load at once = 10 second wait -->
<img src="appetizer-1.jpg" alt="Wings">
<img src="appetizer-2.jpg" alt="Nachos">
<!-- ... 48 more images ... -->
```

**✅ Good Practice**:
```html
<!-- Only visible images load first, others load as user scrolls -->
<img src="appetizer-1.jpg" alt="Wings" loading="lazy">
<img src="appetizer-2.jpg" alt="Nachos" loading="lazy">
<!-- ... loads only when scrolled to ... -->
```

### Service Industry Analogy
**Restaurant Seating = Lazy Loading**:
- Don't set up ALL tables at once when restaurant opens
- Set up tables as customers arrive and are seated
- More efficient use of staff time
- Customers seated first get served faster

---

## 🖼️ Modern Image Formats

### What Are They?
Newer image formats that create smaller files with same or better quality.

### Format Comparison

| Format | Best For | Pros | Cons | Typical Size |
|--------|----------|------|------|--------------|
| **WebP** | Photos, graphics | 25-35% smaller than JPG/PNG | Not supported in old browsers | Small |
| **JPG** | Photos | Universal support | Larger than WebP | Medium |
| **PNG** | Logos, transparency | Supports transparency | Large file sizes | Large |
| **SVG** | Icons, logos | Scales perfectly, tiny files | Not for photos | Tiny |

### How To Choose

```
Is it a photo?
  → Yes: Use WebP (with JPG fallback)
  → No: Is it a logo/icon?
    → Yes: Use SVG
    → No: Is transparency needed?
      → Yes: Use PNG
      → No: Use WebP
```

### Example: Using WebP with Fallback

```html
<picture>
  <!-- Modern browsers get WebP (smaller) -->
  <source srcset="hero.webp" type="image/webp">

  <!-- Older browsers get JPG (larger but works) -->
  <img src="hero.jpg" alt="Restaurant interior">
</picture>
```

💡 **Pro Tip**: Always provide a JPG fallback for WebP images to support older browsers.

---

## 📦 CSS/HTML Minification

### What Is It?
Removing unnecessary characters (spaces, line breaks, comments) from code to make files smaller.

### Why It Matters
- **Unminified CSS**: 45KB file
- **Minified CSS**: 32KB file (28% smaller)
- **Result**: Faster downloads, faster page loads

### Before vs After

**❌ Before (Unminified - 156 characters)**:
```css
/* Navigation styles */
.nav {
  display: flex;
  justify-content: space-between;
  padding: 1rem;
}
```

**✅ After (Minified - 58 characters)**:
```css
.nav{display:flex;justify-content:space-between;padding:1rem}
```

**Result**: 63% smaller file!

### How To Minify (Tier 2)

**Option 1: Online Tools** (if internet available):
- CSS Minifier
- HTML Minifier
- JavaScript Minifier

**Option 2: VS Code Extensions**:
- Minify extension
- One-click minification

**Option 3: Build Process**:
- Vite automatically minifies for production
- No manual work needed

### When To Minify
- ✅ Production websites (public sites)
- ❌ Development (makes code unreadable for debugging)

💡 **Pro Tip**: Keep original files for editing, serve minified versions to users.

---

## 🚫 Render-Blocking Resources

### What Are They?
CSS and JavaScript files that prevent the page from showing until they fully load (like waiting for one slow cook before serving ANY meals).

### Why They're A Problem
- Browser must download and process ALL CSS before showing page
- JavaScript can block HTML parsing
- Result: Blank white screen while user waits

### How To Fix

**For CSS**:
```html
<!-- ❌ Blocks rendering -->
<link rel="stylesheet" href="styles.css">

<!-- ✅ Inline critical CSS, defer rest -->
<style>
  /* Critical above-the-fold styles here */
  .header { display: flex; }
</style>
<link rel="stylesheet" href="styles.css" media="print" onload="this.media='all'">
```

**For JavaScript**:
```html
<!-- ❌ Blocks HTML parsing -->
<script src="app.js"></script>

<!-- ✅ Defers execution until HTML parsed -->
<script src="app.js" defer></script>
```

### Service Industry Analogy
**Kitchen Dependencies = Render Blocking**:
- **Bad**: Wait for desserts to be ready before serving ANY course (everything blocks)
- **Good**: Serve appetizers immediately, desserts come later (progressive rendering)

---

## 🔬 Lighthouse Performance Audit

### What Is It?
A free tool built into Chrome that grades your website's performance (like a health inspection for restaurants).

### How To Run Lighthouse

1. Open website in Chrome
2. Press `F12` (DevTools)
3. Click "Lighthouse" tab
4. Click "Analyze page load"
5. Wait 30-60 seconds
6. Review score and recommendations

### Score Breakdown

| Score Range | Grade | Meaning |
|-------------|-------|---------|
| 90-100 | 🟢 Excellent | Fast, well-optimized |
| 50-89 | 🟡 Needs Improvement | Some issues to fix |
| 0-49 | 🔴 Poor | Serious problems |

### What Lighthouse Checks
- Performance (load speed, metrics)
- Accessibility (can everyone use it?)
- Best Practices (security, modern standards)
- SEO (search engine optimization)

### Example Report

```
Performance: 92 🟢
  - First Contentful Paint: 1.2s ✅
  - Largest Contentful Paint: 2.1s ✅
  - Total Blocking Time: 150ms ⚠️
  - Cumulative Layout Shift: 0.02 ✅
  - Speed Index: 2.3s ✅

Opportunities:
  - Properly size images: Save 1.2s
  - Remove unused CSS: Save 0.4s
```

💡 **Pro Tip**: Run Lighthouse in Incognito mode to avoid interference from browser extensions.

---

## 📊 Performance Metrics

### Core Web Vitals (Most Important)

#### 1. Largest Contentful Paint (LCP)
**What**: Time until largest content element is visible
**Target**: < 2.5 seconds
**Why**: Measures perceived load speed
**Restaurant Analogy**: Time from ordering to first bite

**How To Improve**:
- Optimize images (biggest culprit)
- Improve server response time
- Remove render-blocking resources

#### 2. First Input Delay (FID)
**What**: Time from user interaction to browser response
**Target**: < 100 milliseconds
**Why**: Measures interactivity
**Restaurant Analogy**: Wait time between calling server and them acknowledging you

**How To Improve**:
- Minimize JavaScript execution
- Break up long tasks
- Use web workers

#### 3. Cumulative Layout Shift (CLS)
**What**: How much content moves around while loading
**Target**: < 0.1
**Why**: Measures visual stability
**Restaurant Analogy**: Table settings jumping around (annoying!)

**How To Improve**:
- Always specify image dimensions
- Reserve space for dynamic content
- Avoid inserting content above existing content

### Additional Metrics

#### Time to Interactive (TTI)
**What**: Time until page is fully interactive
**Target**: < 3.8 seconds
**Why**: When users can actually use the page
**Restaurant Analogy**: Time until you can start ordering

#### Speed Index
**What**: How quickly content is visually displayed
**Target**: < 3.4 seconds
**Why**: Measures visual completeness
**Restaurant Analogy**: How fast the dining room fills up with served tables

### Metric Summary Table

| Metric | Target | Measures | Priority |
|--------|--------|----------|----------|
| LCP | < 2.5s | Load speed | 🔴 Critical |
| FID | < 100ms | Interactivity | 🔴 Critical |
| CLS | < 0.1 | Visual stability | 🔴 Critical |
| TTI | < 3.8s | Full interactivity | 🟡 Important |
| Speed Index | < 3.4s | Visual completeness | 🟡 Important |

---

## 🎯 Quick Wins Checklist

Use this checklist to get fast performance improvements:

### Images (Biggest Impact)
- [ ] All images < 200KB
- [ ] Using WebP format
- [ ] `loading="lazy"` on below-fold images
- [ ] Width and height specified on all images
- [ ] No images larger than display size

### CSS/JavaScript
- [ ] CSS minified for production
- [ ] Critical CSS inlined
- [ ] JavaScript deferred or async
- [ ] Unused CSS removed

### Performance Testing
- [ ] Lighthouse score > 90
- [ ] LCP < 2.5s
- [ ] FID < 100ms
- [ ] CLS < 0.1
- [ ] Page load < 2 seconds on 3G

---

## 🆘 Common Issues & Fixes

| ⚠️ Issue | ✅ Solution |
|---------|-----------|
| Images too large | Resize before uploading, compress, use WebP |
| Slow initial load | Implement lazy loading, optimize above-fold content |
| Content jumping around | Add width/height to images, reserve space for dynamic content |
| Low Lighthouse score | Follow Lighthouse recommendations one by one |
| Render-blocking CSS | Inline critical CSS, defer non-critical |
| Too much JavaScript | Remove unused code, defer non-critical scripts |

---

## 📚 Additional Resources

### Tier 2 (Offline) Tools
- **ImageOptim**: Image compression (macOS)
- **RIOT**: Radical Image Optimization Tool (Windows)
- **Squoosh**: Browser-based image compressor
- **VS Code Extensions**: Minify, Image Preview

### Testing Tools
- **Chrome DevTools**: Built-in Lighthouse
- **Network Tab**: See file sizes and load times
- **Coverage Tab**: Find unused CSS/JS

### Learning Resources
- Chrome DevTools Performance guide
- Web.dev performance documentation
- MDN Web Performance guides

---

## 💡 Key Takeaways

1. **Images Matter Most**: 60-80% of page weight, optimize first
2. **Lazy Loading Is Free Speed**: One attribute = faster loads
3. **Modern Formats Win**: WebP is 25-35% smaller than JPG/PNG
4. **Lighthouse Is Your Friend**: Free, instant feedback on performance
5. **Users Are Impatient**: 53% abandon sites that take > 3 seconds
6. **Performance = Better Experience**: Fast sites = happy users = success

---

**Remember**: Making your website fast is like providing quick restaurant service - customers notice and appreciate it! 🚀⚡
