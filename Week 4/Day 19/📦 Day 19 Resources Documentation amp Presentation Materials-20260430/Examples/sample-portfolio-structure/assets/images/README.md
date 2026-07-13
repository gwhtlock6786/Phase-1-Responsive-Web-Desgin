# Images Folder

This folder contains all images used in the portfolio website.

## Current Images Needed

Replace placeholder text below with actual image files:

### Profile & Branding
- `profile-photo.jpg` - Professional headshot (400x400px, optimized)
- `portfolio-banner.png` - Portfolio header banner (1200x400px)

### Project Screenshots
- `project-restaurant.png` - Bella Vista Restaurant screenshot
- `project-retail.png` - Urban Threads Boutique screenshot
- `project-portfolio.png` - Portfolio website screenshot

### Page Screenshots (for README documentation)
- `screenshot-home.png` - Homepage screenshot
- `screenshot-about.png` - About page screenshot
- `screenshot-projects.png` - Projects page screenshot
- `screenshot-contact.png` - Contact page screenshot

## Image Guidelines

### File Formats
- **JPEG (.jpg)**: Photos, screenshots (compress to 80% quality)
- **PNG (.png)**: Graphics with transparency, logos
- **WebP (.webp)**: Modern format for best compression (use with JPG fallback)
- **SVG (.svg)**: Icons, logos (vector format, scales perfectly)

### Optimization
- Compress all images before adding to project
- Target < 200KB per image
- Use appropriate dimensions (don't upload 4K images for 400px display)
- Tools: Squoosh.app, TinyPNG, ImageOptim

### Naming Convention
- Use lowercase with hyphens: `project-name.png`
- Be descriptive: `screenshot-projects-page.png` not `img1.png`
- Include dimensions if multiple sizes: `hero-1920.jpg`, `hero-768.jpg`

### Accessibility
- Always provide descriptive alt text in HTML
- Alt text should describe image content and purpose
- Decorative images should have empty alt: `alt=""`

## Where to Get Images

### Free Stock Photos
- [Unsplash](https://unsplash.com/) - High-quality, free photos
- [Pexels](https://www.pexels.com/) - Free stock photos and videos
- [Pixabay](https://pixabay.com/) - Free images and illustrations

### Icons
- [Heroicons](https://heroicons.com/) - Beautiful SVG icons
- [Font Awesome](https://fontawesome.com/) - Popular icon library
- [Feather Icons](https://feathericons.com/) - Simple, clean icons

### Screenshot Tools
- macOS: Cmd+Shift+4 (select area)
- Windows: Win+Shift+S (Snipping Tool)
- Browser Extensions: Full Page Screen Capture

## Current Placeholders

The following images are referenced but not yet added:
- [ ] profile-photo.jpg
- [ ] portfolio-banner.png
- [ ] project-restaurant.png
- [ ] project-retail.png
- [ ] project-portfolio.png
- [ ] screenshot-home.png
- [ ] screenshot-about.png
- [ ] screenshot-projects.png
- [ ] screenshot-contact.png

**Action Required**: Replace HTML `src` attributes with actual image paths once images are added.

## Image Optimization Checklist

Before adding images to this folder:
- [ ] Resize to appropriate display dimensions
- [ ] Compress to reduce file size (< 200KB target)
- [ ] Convert to WebP with JPG fallback (optional)
- [ ] Use descriptive file names
- [ ] Test loading speed
- [ ] Verify images display correctly in browser

## Future Improvements

As website grows, consider:
- Responsive images with `srcset` and `<picture>` element
- Lazy loading for below-fold images
- WebP format with fallbacks
- Image CDN for faster delivery
- Separate folders for different image types
