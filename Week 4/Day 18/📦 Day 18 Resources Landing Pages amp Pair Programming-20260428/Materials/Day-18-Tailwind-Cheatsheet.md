# Tailwind CSS Utilities Cheatsheet
**Phase 1 Week 4 Day 18 | Quick Reference for Landing Pages**

---

## How to Use This Cheatsheet

**Format**: `class-name` = What it does

**Example**: `text-center` = Centers text

**Multiple Classes**: You can combine classes!
```html
<h1 class="text-3xl font-bold text-center">Big, Bold, Centered Heading</h1>
```

**Pro Tip**: Keep this printed next to you while coding! 📄

---

## Layout & Container

| Class | What It Does | Example Use |
|-------|--------------|-------------|
| `container` | Centers content, adds max-width | Wrap entire page sections |
| `mx-auto` | Centers element horizontally | Center containers: `container mx-auto` |
| `w-full` | Full width (100%) | Make sections span entire width |
| `h-screen` | Full viewport height | Hero sections |
| `max-w-7xl` | Maximum width (extra large) | Limit content width |
| `max-w-4xl` | Maximum width (large) | Readable text sections |
| `max-w-md` | Maximum width (medium) | Forms, cards |

**Common Pattern - Page Section**:
```html
<section class="container mx-auto max-w-7xl">
  <!-- Your content here -->
</section>
```

---

## Flexbox (Arranging Items)

| Class | What It Does | Example Use |
|-------|--------------|-------------|
| `flex` | Turns on flexbox | Required for flex items |
| `flex-col` | Stack items vertically | Mobile layouts |
| `flex-row` | Arrange items horizontally | Desktop layouts |
| `justify-center` | Center items horizontally | Center buttons, logos |
| `justify-between` | Space items apart | Navigation, footers |
| `items-center` | Center items vertically | Align text with icons |
| `gap-4` | Space between items (1rem) | Spacing in flex containers |
| `gap-8` | Space between items (2rem) | Larger spacing |
| `flex-wrap` | Wrap items to next line | Responsive grids |

**Common Pattern - Centered Section**:
```html
<div class="flex flex-col items-center justify-center">
  <!-- Centered content -->
</div>
```

**Common Pattern - Navigation**:
```html
<nav class="flex justify-between items-center">
  <div>Logo</div>
  <div>Menu</div>
</nav>
```

---

## Grid (Columns)

| Class | What It Does | Example Use |
|-------|--------------|-------------|
| `grid` | Turns on grid layout | Required for grid |
| `grid-cols-1` | 1 column | Mobile (default) |
| `grid-cols-2` | 2 columns | Two-column layouts |
| `grid-cols-3` | 3 columns | Services, products |
| `grid-cols-4` | 4 columns | Image galleries |
| `gap-4` | Space between grid items | Standard spacing |
| `gap-8` | Larger space between items | More breathing room |

**Common Pattern - Services Grid (Mobile → Desktop)**:
```html
<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
  <div>Service 1</div>
  <div>Service 2</div>
  <div>Service 3</div>
</div>
```

---

## Spacing (Padding & Margin)

### Padding (Space INSIDE)
| Class | What It Does | Size |
|-------|--------------|------|
| `p-4` | Padding all sides | 1rem (16px) |
| `p-6` | Padding all sides | 1.5rem (24px) |
| `p-8` | Padding all sides | 2rem (32px) |
| `px-4` | Padding left + right | 1rem |
| `py-8` | Padding top + bottom | 2rem |
| `pt-12` | Padding top only | 3rem |
| `pb-12` | Padding bottom only | 3rem |

### Margin (Space OUTSIDE)
| Class | What It Does | Size |
|-------|--------------|------|
| `m-4` | Margin all sides | 1rem |
| `mx-auto` | Center horizontally | Auto left/right |
| `my-8` | Margin top + bottom | 2rem |
| `mt-8` | Margin top only | 2rem |
| `mb-12` | Margin bottom only | 3rem |
| `-mt-20` | Negative margin top | Overlapping sections |

**Common Spacing Scale**:
- `2` = 0.5rem (8px) - Very tight
- `4` = 1rem (16px) - Standard
- `6` = 1.5rem (24px) - Comfortable
- `8` = 2rem (32px) - Generous
- `12` = 3rem (48px) - Large sections
- `16` = 4rem (64px) - Extra large
- `24` = 6rem (96px) - Hero sections

**Common Pattern - Section Spacing**:
```html
<section class="py-16 px-4">
  <!-- Big vertical spacing, smaller horizontal -->
</section>
```

---

## Typography

### Text Size
| Class | What It Does | When to Use |
|-------|--------------|-------------|
| `text-xs` | Extra small (0.75rem) | Fine print, captions |
| `text-sm` | Small (0.875rem) | Supporting text |
| `text-base` | Normal (1rem) | Body text (DEFAULT) |
| `text-lg` | Large (1.125rem) | Intro text |
| `text-xl` | Extra large (1.25rem) | Subheadings |
| `text-2xl` | 2X large (1.5rem) | Small headings |
| `text-3xl` | 3X large (1.875rem) | Medium headings |
| `text-4xl` | 4X large (2.25rem) | Large headings |
| `text-5xl` | 5X large (3rem) | Hero headings |
| `text-6xl` | 6X large (3.75rem) | Huge hero text |

### Font Weight
| Class | What It Does | When to Use |
|-------|--------------|-------------|
| `font-light` | Thin (300) | Elegant, minimal |
| `font-normal` | Normal (400) | Body text (DEFAULT) |
| `font-medium` | Medium (500) | Slightly emphasized |
| `font-semibold` | Semi-bold (600) | Subheadings |
| `font-bold` | Bold (700) | Headings, CTAs |
| `font-extrabold` | Extra bold (800) | Big statements |

### Text Alignment
| Class | What It Does |
|-------|--------------|
| `text-left` | Align left (DEFAULT) |
| `text-center` | Center text |
| `text-right` | Align right |

### Other Text Utilities
| Class | What It Does |
|-------|--------------|
| `uppercase` | ALL CAPS |
| `lowercase` | all lowercase |
| `capitalize` | Capitalize First Letter |
| `italic` | Italicized text |
| `underline` | Underlined text |
| `leading-tight` | Tight line spacing |
| `leading-relaxed` | Loose line spacing |

**Common Pattern - Hero Heading**:
```html
<h1 class="text-5xl font-bold text-center leading-tight">
  Your Amazing Headline
</h1>
```

**Common Pattern - Body Text**:
```html
<p class="text-base leading-relaxed">
  Easy to read paragraph text.
</p>
```

---

## Colors

### Text Colors
| Class | What It Does |
|-------|--------------|
| `text-white` | White text |
| `text-black` | Black text |
| `text-gray-600` | Medium gray |
| `text-gray-800` | Dark gray |
| `text-red-600` | Red (errors) |
| `text-green-600` | Green (success) |
| `text-blue-600` | Blue (links) |

### Background Colors
| Class | What It Does |
|-------|--------------|
| `bg-white` | White background |
| `bg-black` | Black background |
| `bg-gray-100` | Light gray |
| `bg-gray-800` | Dark gray |
| `bg-red-600` | Red background |
| `bg-green-600` | Green background |
| `bg-blue-600` | Blue background |

**Color Intensity Scale**: 50 (lightest) → 900 (darkest)
- `100-200`: Very light backgrounds
- `300-400`: Light accents
- `500-600`: Standard colors
- `700-800`: Dark colors
- `900`: Very dark

**Common Pattern - Dark Section with Light Text**:
```html
<section class="bg-gray-800 text-white py-16">
  <!-- Dark background, white text -->
</section>
```

**Common Pattern - Colored Button**:
```html
<button class="bg-blue-600 text-white px-6 py-3">
  Click Me
</button>
```

---

## Buttons & Interactive Elements

### Button Basics
| Class Combination | Result |
|-------------------|--------|
| `px-6 py-3` | Standard button padding |
| `px-8 py-4` | Large button padding |
| `rounded` | Slightly rounded corners |
| `rounded-lg` | More rounded corners |
| `rounded-full` | Pill-shaped button |

### Hover Effects
| Class | What It Does |
|-------|--------------|
| `hover:bg-blue-700` | Darker on hover |
| `hover:scale-105` | Slightly bigger on hover |
| `transition` | Smooth animation |
| `cursor-pointer` | Shows pointer cursor |

**Common Pattern - Professional Button**:
```html
<button class="bg-blue-600 text-white px-6 py-3 rounded-lg
               hover:bg-blue-700 transition cursor-pointer">
  Get Started
</button>
```

**Common Pattern - Outline Button**:
```html
<button class="border-2 border-blue-600 text-blue-600 px-6 py-3
               rounded-lg hover:bg-blue-600 hover:text-white transition">
  Learn More
</button>
```

---

## Borders & Rounded Corners

### Borders
| Class | What It Does |
|-------|--------------|
| `border` | 1px border all sides |
| `border-2` | 2px border |
| `border-t` | Border top only |
| `border-b` | Border bottom only |
| `border-gray-300` | Light gray border |
| `border-gray-600` | Dark gray border |

### Rounded Corners
| Class | What It Does |
|-------|--------------|
| `rounded` | Small rounded (0.25rem) |
| `rounded-md` | Medium rounded (0.375rem) |
| `rounded-lg` | Large rounded (0.5rem) |
| `rounded-xl` | Extra large (0.75rem) |
| `rounded-full` | Completely round (circles) |

**Common Pattern - Card**:
```html
<div class="border border-gray-300 rounded-lg p-6">
  <!-- Card content -->
</div>
```

---

## Shadows

| Class | What It Does | When to Use |
|-------|--------------|-------------|
| `shadow` | Small shadow | Subtle depth |
| `shadow-md` | Medium shadow | Cards |
| `shadow-lg` | Large shadow | Important cards |
| `shadow-xl` | Extra large shadow | Hero sections |
| `shadow-none` | Remove shadow | Flat design |
| `hover:shadow-xl` | Shadow on hover | Interactive cards |

**Common Pattern - Card with Hover**:
```html
<div class="rounded-lg shadow-md hover:shadow-xl transition p-6">
  <!-- Card that lifts on hover -->
</div>
```

---

## Responsive Design

### Mobile-First Prefixes
| Prefix | Screen Size | When It Applies |
|--------|-------------|-----------------|
| (none) | All sizes | Mobile first (default) |
| `sm:` | ≥640px | Small tablets |
| `md:` | ≥768px | Tablets, small laptops |
| `lg:` | ≥1024px | Laptops, desktops |
| `xl:` | ≥1280px | Large desktops |

**How It Works**:
- Start with mobile styles (no prefix)
- Add larger screen styles with prefixes
- Styles cascade up (mobile → desktop)

**Common Pattern - Responsive Text**:
```html
<h1 class="text-3xl md:text-5xl lg:text-6xl">
  <!-- Small on mobile, bigger on desktop -->
</h1>
```

**Common Pattern - Responsive Grid**:
```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <!-- 1 column mobile, 2 tablet, 3 desktop -->
</div>
```

**Common Pattern - Hide on Mobile**:
```html
<div class="hidden md:block">
  <!-- Only shows on tablet and up -->
</div>
```

---

## Common Landing Page Patterns

### Hero Section (Full Screen)
```html
<section class="bg-gray-800 text-white h-screen flex items-center justify-center">
  <div class="text-center px-4">
    <h1 class="text-5xl font-bold mb-4">Your Headline</h1>
    <p class="text-xl mb-8">Your subheading here</p>
    <button class="bg-blue-600 px-8 py-4 rounded-lg hover:bg-blue-700">
      Get Started
    </button>
  </div>
</section>
```

### Services Grid (Responsive)
```html
<section class="container mx-auto px-4 py-16">
  <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
    <div class="border rounded-lg p-6 shadow-md">
      <h3 class="text-2xl font-bold mb-2">Service 1</h3>
      <p>Description here</p>
    </div>
    <!-- Repeat for other services -->
  </div>
</section>
```

### Testimonial Card
```html
<div class="bg-white border border-gray-200 rounded-lg p-6 shadow-md">
  <div class="flex items-center mb-4">
    <div class="text-yellow-500 text-xl">⭐⭐⭐⭐⭐</div>
  </div>
  <p class="text-gray-700 mb-4 italic">"Great service!"</p>
  <p class="text-gray-600 font-semibold">- Customer Name</p>
</div>
```

### Contact Section
```html
<section class="bg-blue-600 text-white py-16 px-4">
  <div class="max-w-4xl mx-auto text-center">
    <h2 class="text-4xl font-bold mb-4">Get In Touch</h2>
    <p class="text-xl mb-8">We'd love to hear from you!</p>
    <div class="flex flex-col md:flex-row gap-4 justify-center">
      <a href="tel:312-555-0100"
         class="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold">
        📞 Call Us
      </a>
      <a href="mailto:info@example.com"
         class="border-2 border-white px-6 py-3 rounded-lg">
        ✉️ Email Us
      </a>
    </div>
  </div>
</section>
```

### Simple Footer
```html
<footer class="bg-gray-800 text-white py-8 px-4 text-center">
  <p class="text-gray-400">&copy; 2025 Your Business. All rights reserved.</p>
  <div class="flex gap-4 justify-center mt-4">
    <a href="#" class="hover:text-gray-300">Privacy</a>
    <a href="#" class="hover:text-gray-300">Terms</a>
    <a href="#" class="hover:text-gray-300">Contact</a>
  </div>
</footer>
```

---

## Quick Troubleshooting

### Problem: My container is too wide
**Solution**: Add `max-w-7xl` or `max-w-4xl`

### Problem: Text is too close together
**Solution**: Add `leading-relaxed` or `space-y-4`

### Problem: Elements are touching
**Solution**: Add `gap-4` (flex/grid) or `mb-4` (margin-bottom)

### Problem: Text is hard to read
**Solution**: Increase size (`text-lg`), add contrast (dark text on light bg)

### Problem: Not responsive on mobile
**Solution**: Use `flex-col` on mobile, `md:flex-row` on desktop

### Problem: Button doesn't look clickable
**Solution**: Add `hover:bg-blue-700 transition cursor-pointer`

---

## Pro Tips

1. **Start Mobile**: Build for phones first, then add `md:` and `lg:` styles
2. **Use Container**: Wrap sections in `container mx-auto` for centered content
3. **Consistent Spacing**: Use spacing scale (4, 6, 8, 12, 16) consistently
4. **Test on Phone**: Check Chrome DevTools mobile view constantly
5. **Keep It Simple**: Don't use every class - sometimes less is more!

---

**Save this sheet! You'll use these classes in 90% of your landing pages.** 🎨
