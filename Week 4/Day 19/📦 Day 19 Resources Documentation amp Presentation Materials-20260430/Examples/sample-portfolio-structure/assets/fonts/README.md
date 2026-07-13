# Fonts Folder

This folder contains self-hosted web fonts for the portfolio website.

## Why Self-Host Fonts?

**Advantages:**
- Faster loading (no external requests to Google Fonts)
- Better privacy (no user tracking)
- Works offline
- GDPR compliant
- Full control over font files

**Disadvantages:**
- Need to manage font files yourself
- Larger initial repository size
- Must update manually if fonts change

## Current Font Stack

This portfolio uses **Inter** font family from [Google Fonts](https://fonts.google.com/specimen/Inter).

### Weights Needed:
- 400 (Regular) - Body text
- 700 (Bold) - Headings and emphasis

### Format:
- WOFF2 (best compression, modern browsers)
- WOFF (fallback for older browsers)

## Files to Add

Currently using CDN for simplicity. To self-host, download and add:

```
assets/fonts/
├── inter-regular.woff2
├── inter-regular.woff
├── inter-bold.woff2
└── inter-bold.woff
```

## How to Self-Host Fonts

### Step 1: Download Fonts

**Option A: Google Fonts Helper**
1. Visit [google-webfonts-helper.herokuapp.com](https://google-webfonts-helper.herokuapp.com/)
2. Search for "Inter"
3. Select weights: 400, 700
4. Select "Modern Browsers" (WOFF2)
5. Copy CSS and download files

**Option B: Direct from Google Fonts**
1. Visit [fonts.google.com/specimen/Inter](https://fonts.google.com/specimen/Inter)
2. Select weights 400 and 700
3. Download font family
4. Convert TTF to WOFF2 using [transfonter.org](https://transfonter.org/)

### Step 2: Add Font Files

Place downloaded files in this folder:
- `inter-regular.woff2`
- `inter-bold.woff2`

### Step 3: Update CSS

In `style.css`, replace Tailwind CDN link with:

```css
@font-face {
    font-family: 'Inter';
    font-style: normal;
    font-weight: 400;
    font-display: swap;
    src: url('assets/fonts/inter-regular.woff2') format('woff2'),
         url('assets/fonts/inter-regular.woff') format('woff');
}

@font-face {
    font-family: 'Inter';
    font-style: normal;
    font-weight: 700;
    font-display: swap;
    src: url('assets/fonts/inter-bold.woff2') format('woff2'),
         url('assets/fonts/inter-bold.woff') format('woff');
}
```

### Step 4: Configure Tailwind

If using Tailwind config file, add:

```js
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
}
```

## Font Loading Strategy

**font-display: swap**
- Shows fallback font immediately
- Swaps to web font when loaded
- Prevents Flash of Invisible Text (FOIT)
- Best for performance

**Alternatives:**
- `auto` - Browser default
- `block` - Wait for font (3s timeout)
- `fallback` - Very short block period
- `optional` - Use if fast, skip if slow

## Performance Tips

### Optimize Font Loading
1. **Preload critical fonts** in HTML `<head>`:
```html
<link rel="preload" href="assets/fonts/inter-regular.woff2" as="font" type="font/woff2" crossorigin>
```

2. **Use WOFF2 format** (best compression, ~30% smaller than WOFF)

3. **Subset fonts** to include only needed characters:
   - Latin characters only (remove Cyrillic, Greek, etc.)
   - Use [subsetter tool](https://everythingfonts.com/subsetter)

4. **Limit font weights**:
   - Only include 400 and 700 (not 100-900)
   - Reduces file size significantly

### Fallback Fonts

Specify similar system fonts as fallbacks:

```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI',
             Roboto, 'Helvetica Neue', Arial, sans-serif;
```

This ensures text is readable even if custom font fails to load.

## Current Implementation

**Status**: Using Tailwind CDN with system fonts

**To switch to self-hosted:**
1. Download Inter font files (WOFF2)
2. Add files to this folder
3. Update `style.css` with @font-face rules
4. Remove Tailwind CDN, use local build
5. Test across browsers

## Font Licensing

**Inter Font License:**
- Open Font License (OFL)
- Free for personal and commercial use
- Can be modified and redistributed
- See [LICENSE](https://github.com/rsms/inter/blob/master/LICENSE.txt)

Always verify font licenses before using:
- Google Fonts = Generally free
- Commercial fonts = May require purchase
- Read license terms carefully

## Testing Checklist

After adding self-hosted fonts:
- [ ] Fonts load correctly in Chrome
- [ ] Fonts load correctly in Firefox
- [ ] Fonts load correctly in Safari
- [ ] Fallback fonts work if web fonts fail
- [ ] Page doesn't show FOIT (invisible text flash)
- [ ] Font files are compressed (WOFF2)
- [ ] File sizes are reasonable (< 50KB per weight)

## Resources

**Font Hosting:**
- [google-webfonts-helper](https://google-webfonts-helper.herokuapp.com/)
- [Transfonter](https://transfonter.org/) - Font converter
- [Subsetter](https://everythingfonts.com/subsetter) - Reduce font file size

**Learning:**
- [MDN: @font-face](https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face)
- [Web.dev: Font Loading](https://web.dev/font-best-practices/)
- [CSS-Tricks: Web Fonts](https://css-tricks.com/snippets/css/using-font-face/)

## Future Enhancements

Consider adding:
- Variable fonts (single file, multiple weights)
- Additional weights for more design flexibility
- Italic styles if needed
- Icon fonts or SVG icons
