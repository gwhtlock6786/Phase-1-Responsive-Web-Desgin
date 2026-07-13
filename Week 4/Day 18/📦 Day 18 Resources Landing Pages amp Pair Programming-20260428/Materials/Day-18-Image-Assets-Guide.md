# Day 18: Image Assets Guide for Landing Pages

**Purpose**: Help students find, use, and optimize images for their landing page projects in a Tier 2 (limited internet) environment.

**Challenge**: Landing pages need professional images, but students may have limited or no internet access during class. This guide provides multiple solutions.

---

## Table of Contents

1. [Why Images Matter](#why-images-matter)
2. [Image Strategies for Tier 2 Environment](#image-strategies-for-tier-2-environment)
3. [Using Placeholder Images (Offline-Friendly)](#using-placeholder-images-offline-friendly)
4. [Free Stock Photo Resources](#free-stock-photo-resources)
5. [Recommended Image Sizes](#recommended-image-sizes)
6. [Adding Images to HTML](#adding-images-to-html)
7. [Image Optimization Best Practices](#image-optimization-best-practices)
8. [Copyright and Attribution](#copyright-and-attribution)
9. [Tier 2-Specific Solutions](#tier-2-specific-solutions)

---

## Why Images Matter

Professional landing pages NEED high-quality images. Here's why:

**Visual Impact**:
- Humans process images 60,000 times faster than text
- Landing pages with images convert 40% better than text-only pages
- Professional photos establish credibility and trust

**Real-World Standard**:
- Every professional landing page you've seen has images
- Employers expect to see image implementation in your portfolio
- Images show you understand web design, not just HTML/CSS

**Examples**:
- Restaurant landing pages: Food photography, chef photos, ambiance shots
- Retail stores: Product images, lifestyle photos, store interior
- Hotels: Room photos, amenities, location shots

---

## Image Strategies for Tier 2 Environment

Since you may have limited internet access, here are THREE strategies (in order of preference):

### Strategy 1: Pre-Downloaded Image Library (BEST for Tier 2)
**How it works**: Instructor pre-downloads curated images to local server/USB drives

**Student process**:
1. Browse pre-downloaded image folder on shared drive
2. Copy images you need to your project folder
3. Reference local image files in your HTML

**Advantages**:
- Works 100% offline
- Curated, professional images
- No copyright concerns (instructor pre-selects free-to-use images)
- Fast loading (local files)

**Where to find**:
- Check your local drives for `/shared/images/landing-pages/` folder
- Ask instructor for USB drive with image library
- Images organized by category: food, retail, hotels, fitness, services

### Strategy 2: Placeholder Image Services (WORKS OFFLINE)
**How it works**: Use URL-based placeholder services that generate images

**Student process**:
1. Use placeholder service URLs in your HTML
2. Images generate automatically from the URL
3. Replace with real images later if you want

**Advantages**:
- No files to download or manage
- Works offline (some services)
- Easy to implement
- Perfect for learning HTML structure first

**Disadvantages**:
- Not as professional-looking as real photos
- Some services require internet connection

### Strategy 3: Limited Internet Time (If Available)
**How it works**: Use brief internet access to download images you need

**Student process**:
1. Before internet time: Write your HTML structure and identify exactly what images you need
2. During internet time: Quickly download 4-5 specific images from free stock sites
3. After internet: Continue working offline with downloaded images

**Advantages**:
- Access to millions of professional photos
- Real images for your portfolio

**Disadvantages**:
- Requires some internet access
- Time pressure to download quickly

---

## Using Placeholder Images (Offline-Friendly)

### Method 1: via.placeholder.com (Requires Internet)

**What it is**: Service that generates placeholder images from URL parameters

**Basic usage**:
```html
<img src="https://via.placeholder.com/800x600" alt="Placeholder image">
```

**Customized examples**:
```html
<!-- Hero background image -->
<img src="https://via.placeholder.com/1920x1080/ff6347/ffffff?text=Restaurant+Hero"
     alt="Restaurant hero image">

<!-- Service card images -->
<img src="https://via.placeholder.com/400x300/4169E1/ffffff?text=Pasta"
     alt="Pasta dish">

<!-- Team member photo -->
<img src="https://via.placeholder.com/300x300/808080/ffffff?text=Chef+Photo"
     alt="Chef Marco">
```

**URL breakdown**:
- `800x600` = Width x Height in pixels
- `ff6347` = Background color (hex code, red)
- `ffffff` = Text color (hex code, white)
- `?text=Your+Text` = Text displayed on image

**Advantages**:
- Fast to implement
- No files to manage
- Easy to change sizes

**Disadvantages**:
- Requires internet connection
- Doesn't look as professional as real photos

### Method 2: Emojis as Image Placeholders (100% Offline)

**What it is**: Use large emoji icons instead of images (works completely offline)

**Example**:
```html
<!-- Service cards with emoji "images" -->
<div class="service-card">
    <div class="text-6xl mb-4 text-center">🍝</div>
    <h3>Fettuccine Alfredo</h3>
    <p>Handmade pasta in creamy parmesan sauce</p>
</div>

<div class="service-card">
    <div class="text-6xl mb-4 text-center">🍕</div>
    <h3>Wood-Fired Pizza</h3>
    <p>Traditional Neapolitan style pizza</p>
</div>
```

**Good emoji choices by business type**:

**Restaurant**:
- 🍝 Pasta
- 🍕 Pizza
- 🍔 Burger
- 🥗 Salad
- 🍰 Dessert
- 🍷 Wine
- ☕ Coffee

**Retail/Fashion**:
- 👗 Dress
- 👔 Formal wear
- 👟 Shoes
- 💍 Jewelry
- 👜 Handbag
- 🎁 Gift

**Hotel/B&B**:
- 🏨 Hotel
- 🛏️ Bed
- 🛁 Bath
- 🌅 View
- 🍽️ Dining
- 🏊 Pool

**Coffee Shop**:
- ☕ Coffee
- 🥐 Croissant
- 🍵 Tea
- 🥪 Sandwich
- 🥤 Cold brew

**Fitness/Salon**:
- 💪 Fitness
- 💇 Haircut
- 💅 Manicure
- 🧘 Yoga
- 🏋️ Weights

**Advantages**:
- Works 100% offline
- No files needed
- Fun and friendly aesthetic
- Easy to implement

**Disadvantages**:
- Less professional than photos
- Better for practice/learning than final portfolio

---

## Free Stock Photo Resources

If you have internet access (even briefly), these sites offer FREE professional photos:

### 1. Unsplash (unsplash.com)
- **Best for**: High-quality artistic photos
- **License**: Free to use, no attribution required
- **Search tips**: "restaurant interior", "food photography", "hotel room", "coffee shop"
- **Download**: Multiple sizes available, choose "Medium" or "Large" for web use

### 2. Pexels (pexels.com)
- **Best for**: Diverse business and lifestyle photos
- **License**: Free to use, no attribution required
- **Search tips**: Very specific searches work best ("barista making latte", "boutique clothing store")
- **Download**: Select "Large" size for landing page use

### 3. Pixabay (pixabay.com)
- **Best for**: Variety of subjects
- **License**: Free to use, no attribution required
- **Search tips**: Filter by "Photos" only (not illustrations)
- **Download**: Choose 1920x1280 or larger

### Quick Download Strategy (If Internet Is Limited)

**Before internet access**:
1. Write down EXACTLY what images you need:
   - 1 hero background (1920x1080)
   - 4 service/product images (800x600)
   - 1-2 about section images (optional)

2. Write specific search terms:
   - ✅ "Italian restaurant interior"
   - ✅ "Fettuccine pasta plate top view"
   - ❌ "food" (too broad)

**During internet access** (10-15 minutes):
1. Go to Unsplash or Pexels
2. Search your specific terms
3. Download Large size
4. Rename files immediately (`hero-restaurant.jpg`, `pasta-dish.jpg`)
5. Move to your project folder

**After internet access**:
Continue working offline with your downloaded images.

---

## Recommended Image Sizes

### Hero Section Background
- **Size**: 1920x1080 pixels (16:9 ratio)
- **Format**: JPG
- **File size**: Under 500KB (compressed)
- **Usage**: Full-width background image

```html
<section class="hero h-screen bg-cover bg-center"
         style="background-image: url('images/hero-bg.jpg')">
    <!-- Hero content -->
</section>
```

### Service/Product Cards
- **Size**: 800x600 pixels (4:3 ratio) or 600x600 (square)
- **Format**: JPG or PNG
- **File size**: Under 200KB each
- **Usage**: Featured images in grid layouts

```html
<img src="images/pasta-dish.jpg"
     alt="Fettuccine Alfredo pasta dish"
     class="w-full h-48 object-cover rounded-lg">
```

### About Section Photos
- **Size**: 800x600 pixels minimum
- **Format**: JPG
- **File size**: Under 300KB
- **Usage**: Accompanying the about story

### Team Member Photos
- **Size**: 400x400 pixels (square)
- **Format**: JPG
- **File size**: Under 100KB each
- **Usage**: Staff profiles, testimonials

---

## Adding Images to HTML

### Basic Image Syntax

```html
<img src="path/to/image.jpg" alt="Description of image">
```

**Key parts**:
- `src="..."` = Path to the image file
- `alt="..."` = Text description (REQUIRED for accessibility)

### Image Location Strategies

**Strategy 1: Images folder (RECOMMENDED)**
```
your-project/
├── landing-page.html
└── images/
    ├── hero-bg.jpg
    ├── pasta.jpg
    ├── pizza.jpg
    └── tiramisu.jpg
```

```html
<img src="images/pasta.jpg" alt="Fettuccine Alfredo">
```

**Strategy 2: Same folder (Simple, but messy)**
```
your-project/
├── landing-page.html
├── hero-bg.jpg
├── pasta.jpg
└── pizza.jpg
```

```html
<img src="pasta.jpg" alt="Fettuccine Alfredo">
```

**Strategy 3: Placeholder URLs (No files needed)**
```html
<img src="https://via.placeholder.com/800x600" alt="Pasta dish">
```

### Styling Images with Tailwind CSS

**Full-width hero background** (using CSS):
```html
<section class="hero h-screen bg-cover bg-center"
         style="background-image: url('images/hero-bg.jpg')">
    <div class="bg-black bg-opacity-40 h-full flex items-center justify-center">
        <!-- Your hero content -->
    </div>
</section>
```

**Card images** (contained, rounded):
```html
<div class="service-card">
    <img src="images/pasta.jpg"
         alt="Fettuccine Alfredo"
         class="w-full h-48 object-cover rounded-lg mb-4">
    <h3>Fettuccine Alfredo</h3>
    <p>Description here</p>
</div>
```

**Circular profile photos**:
```html
<img src="images/chef.jpg"
     alt="Chef Marco Rossi"
     class="w-32 h-32 rounded-full object-cover mx-auto">
```

**Common Tailwind image classes**:
- `w-full` = Full width of container
- `h-48` = Fixed height (12rem / 192px)
- `object-cover` = Crop image to fill container (maintains aspect ratio)
- `object-contain` = Fit image inside container (no cropping)
- `rounded-lg` = Rounded corners
- `rounded-full` = Perfect circle
- `shadow-md` = Drop shadow

---

## Image Optimization Best Practices

### Why Optimization Matters
- Large images slow down page loading
- Slow pages frustrate users (53% leave if load time >3 seconds)
- Search engines penalize slow sites
- Professional developers always optimize images

### How to Optimize (Before Adding to Project)

**Option 1: Online Image Compressor** (If you have internet)
1. Go to tinypng.com or compressor.io
2. Upload your image
3. Download compressed version
4. Use compressed version in your project

**Typical results**:
- Before: 2.5 MB
- After: 250 KB
- Quality: Nearly identical visually

**Option 2: Manual Resizing** (Offline-friendly)
If you have image editing software (Paint on Windows, Preview on Mac):
1. Open image
2. Resize to recommended dimensions (see above)
3. Save as JPG with quality set to 80-85%

### File Format Guidelines

**Use JPG for**:
- Photographs
- Complex images with many colors
- Hero backgrounds
- Food photography

**Use PNG for**:
- Logos (with transparency)
- Graphics with text
- Images needing transparency
- Simple illustrations

**Use WebP for** (advanced):
- Best compression for modern browsers
- Requires fallback for older browsers

---

## Copyright and Attribution

### Understanding Image Rights

**Free to Use (No Attribution Required)**:
- Unsplash, Pexels, Pixabay
- Pre-downloaded image library from instructor
- Your own photos

**Free to Use (Attribution Required)**:
- Some images on Flickr (check license)
- Creative Commons licensed images

**NOT Free to Use (DO NOT USE)**:
- Google Images search results (unless clearly marked as free)
- Stock photo sites like Shutterstock (paid)
- Photos from other people's websites
- Celebrity photos, brand logos

### How to Add Attribution (If Required)

If an image requires attribution:

```html
<!-- In your footer -->
<p class="text-sm text-gray-500">
    Photo by [Photographer Name] on
    <a href="[source-url]">Unsplash</a>
</p>
```

**Good news**: Unsplash, Pexels, and Pixabay DON'T require attribution (but it's nice to include).

---

## Tier 2-Specific Solutions

### Solution 1: Local Image Server

**How it works**: Instructor sets up a local file server with curated image library

**Student access**:
1. Connect to local network
2. Browse to `\\server\images\landing-pages\`
3. Copy images to your project folder

**Advantages**:
- Works completely offline
- Fast access (local network)
- Curated, legal images

**Ask your instructor** if this is set up for your class.

### Solution 2: USB Image Library

**How it works**: Instructor provides USB drives with organized image folders

**Student access**:
1. Plug in USB drive
2. Navigate to appropriate folder (restaurant, retail, hotel, etc.)
3. Copy images you need
4. Work offline

**Folder structure example**:
```
USB-IMAGES/
├── restaurants/
│   ├── food/
│   ├── interiors/
│   └── chefs/
├── retail/
│   ├── products/
│   ├── stores/
│   └── lifestyle/
├── hotels/
│   ├── rooms/
│   ├── amenities/
│   └── exteriors/
└── general/
    ├── backgrounds/
    └── textures/
```

### Solution 3: Image Download Day

**How it works**: Schedule one class period with internet access specifically for image gathering

**Process**:
1. Week before: Students finalize their landing page content and identify needed images
2. Image Download Day: Students spend 30 minutes downloading all images they need
3. Remaining weeks: Work offline with downloaded images

**Checklist for Image Download Day**:
- [ ] Know exactly what images you need (write a list)
- [ ] Have specific search terms ready
- [ ] Create `images/` folder in your project before downloading
- [ ] Rename images immediately after downloading
- [ ] Verify images display correctly before internet time ends

### Solution 4: Emoji + Gradient Hybrid

**How it works**: Combine emojis with gradient backgrounds for visual interest without images

**Example**:
```html
<div class="service-card bg-gradient-to-br from-blue-500 to-purple-600 text-white p-8 rounded-lg">
    <div class="text-6xl mb-4 text-center">🍝</div>
    <h3 class="text-2xl font-bold mb-2">Fettuccine Alfredo</h3>
    <p>Handmade pasta in creamy parmesan sauce</p>
</div>
```

**Advantages**:
- 100% offline
- Fast loading
- Modern aesthetic
- No copyright concerns

**Perfect for**:
- Practice projects
- Initial prototypes
- When internet access is unavailable

---

## Troubleshooting Common Image Issues

### Issue 1: Image not displaying (broken image icon)

**Possible causes**:
1. Typo in file path
2. Image file isn't in the right folder
3. File extension doesn't match (saved as .png, referenced as .jpg)

**Solution**:
1. Check file path exactly matches folder structure
2. Verify image exists in that location
3. Check spelling of filename (case-sensitive!)
4. Verify file extension matches

```html
<!-- Wrong -->
<img src="images/pasta.jpg" alt="Pasta">
<!-- If file is actually pasta.JPG or Pasta.jpg -->

<!-- Correct -->
<img src="images/Pasta.jpg" alt="Pasta">
```

### Issue 2: Image loads but looks distorted/stretched

**Cause**: Not using `object-cover` or `object-contain`

**Solution**:
```html
<!-- Add object-cover class -->
<img src="images/pasta.jpg"
     alt="Pasta"
     class="w-full h-48 object-cover rounded-lg">
```

### Issue 3: Images are too large (slow page loading)

**Cause**: Using unoptimized high-resolution images (5MB+ files)

**Solution**:
1. Compress images using TinyPNG or similar
2. Resize images to recommended dimensions
3. Convert to JPG format (if PNG)

**Target file sizes**:
- Hero background: <500KB
- Card images: <200KB each
- Profile photos: <100KB each

### Issue 4: Alt text missing

**Cause**: Forgot to add alt attribute

**Why it matters**:
- Screen readers need alt text for blind users
- Search engines use alt text for SEO
- Alt text shows if image fails to load

**Solution**: Always include descriptive alt text
```html
<!-- Wrong -->
<img src="images/pasta.jpg">

<!-- Correct -->
<img src="images/pasta.jpg" alt="Fettuccine Alfredo pasta with parmesan sauce">
```

---

## Quick Reference: Image Checklist

Before submitting your landing page, verify:

**File Organization**:
- [ ] All images in `images/` folder
- [ ] Files named descriptively (`hero-restaurant.jpg`, not `IMG_1234.jpg`)
- [ ] No spaces in filenames (use hyphens: `chef-marco.jpg`)

**HTML Implementation**:
- [ ] Every `<img>` has `src` and `alt` attributes
- [ ] All image paths are correct (no broken images)
- [ ] Alt text is descriptive and helpful

**Styling**:
- [ ] Images have appropriate Tailwind classes
- [ ] Images are responsive (look good on mobile)
- [ ] Images don't distort or stretch

**Optimization**:
- [ ] Image files are optimized (reasonable file sizes)
- [ ] Hero background is <500KB
- [ ] Card images are <200KB each

**Legal**:
- [ ] All images are free to use (from approved sources)
- [ ] Attribution added if required
- [ ] No copyrighted images from Google search

---

## For Instructors: Setting Up Tier 2 Image Library

**Pre-download curated collections**:
1. Visit Unsplash, Pexels, Pixabay
2. Download ~100-200 high-quality images covering common business types
3. Organize into folders by category
4. Compress and optimize all images
5. Make available via local server or USB drives

**Recommended categories**:
- Restaurants: Food, dining rooms, chefs, exteriors
- Retail: Products, store interiors, shopping
- Hotels: Rooms, amenities, exteriors, lobbies
- Fitness: Gym equipment, yoga, trainers, classes
- Salons: Stylists, hair services, salon interiors
- Coffee shops: Coffee, pastries, cafe interiors
- General: Backgrounds, textures, patterns

**Storage options**:
- Local file server on school network
- USB drives (multiple copies for circulation)
- Pre-loaded on student workstations
- Shared Dropbox/Google Drive folder (requires internet)

---

## Summary: Best Practice Workflow

**For Tier 2 Environment (Recommended Approach)**:

1. **Plan first** (Day 1):
   - Decide what images you need
   - Write down specific requirements

2. **Get images** (Day 1-2):
   - Option A: Copy from instructor's pre-downloaded library
   - Option B: Use placeholder services/emojis
   - Option C: Download during brief internet access

3. **Organize** (Day 2):
   - Create `images/` folder in project
   - Rename files descriptively
   - Verify all images display correctly

4. **Implement** (Day 2-3):
   - Add `<img>` tags with proper alt text
   - Style with Tailwind CSS
   - Test responsive behavior

5. **Optimize** (Day 3):
   - Compress large files
   - Check page load speed
   - Fix any broken images

6. **Final check** (Before submission):
   - All images load correctly
   - Alt text is complete
   - Mobile responsive
   - Professional appearance

---

## Additional Resources

**Free Stock Photo Sites** (if internet available):
- Unsplash.com
- Pexels.com
- Pixabay.com

**Image Optimization Tools** (if internet available):
- TinyPNG.com
- Compressor.io
- Squoosh.app

**Placeholder Services**:
- via.placeholder.com
- picsum.photos (random photos)
- placeholder.com

**Ask Your Instructor**:
- Where is the local image library?
- Can I bring images from home on USB?
- When is the next internet access time?

---

**Remember**: The goal of this project is to demonstrate your HTML/CSS skills, not your photography skills. Using pre-made images or placeholders is completely acceptable. Focus your time on building a professional, responsive landing page structure!

---

**Document Version**: 1.0
**Created**: 2025-11-10
**Tier**: 2 (Limited Internet, Local Infrastructure)
**Phase**: 1 - Digital Foundations
**Week**: 4
**Day**: 18
