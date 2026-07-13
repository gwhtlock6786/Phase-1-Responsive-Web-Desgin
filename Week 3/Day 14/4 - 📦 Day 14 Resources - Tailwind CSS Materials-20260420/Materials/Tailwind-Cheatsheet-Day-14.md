# Tailwind CSS Cheatsheet - Phase 1 Week 3 Day 14

Quick reference for the most common Tailwind utility classes.

---

## 📏 SPACING (Padding & Margin)

### Scale Reference
```
1 = 4px    |  5 = 20px   |  10 = 40px
2 = 8px    |  6 = 24px   |  12 = 48px
3 = 12px   |  7 = 28px   |  16 = 64px
4 = 16px   |  8 = 32px   |  20 = 80px
```

### Padding
| Class | Effect | Example Use |
|-------|--------|-------------|
| `p-4` | Padding all sides | Cards, containers |
| `px-4` | Padding left + right | Buttons, inputs |
| `py-4` | Padding top + bottom | Buttons, sections |
| `pt-4` | Padding top only | Section spacing |
| `pr-4` | Padding right only | Specific needs |
| `pb-4` | Padding bottom only | Spacing below |
| `pl-4` | Padding left only | Indentation |

### Margin
| Class | Effect | Example Use |
|-------|--------|-------------|
| `m-4` | Margin all sides | Element spacing |
| `mx-4` | Margin left + right | Horizontal spacing |
| `my-4` | Margin top + bottom | Vertical spacing |
| `mx-auto` | Center element | Centering containers |
| `mt-4` | Margin top only | Space above |
| `mb-4` | Margin bottom only | Space below |

**Common Patterns:**
- Cards: `p-6`
- Buttons: `px-6 py-3`
- Sections: `py-12 px-4`
- Container centering: `max-w-6xl mx-auto`

---

## 🎨 COLORS

### Color Shades (100-900)
```
100 = Lightest    500 = Medium (default)    900 = Darkest
200 = Very Light  600 = Medium-Dark
300 = Light       700 = Dark
400 = Med-Light   800 = Very Dark
```

### Background Colors
| Class | Color | Common Use |
|-------|-------|------------|
| `bg-white` | White | Cards, containers |
| `bg-gray-50` | Very light gray | Page backgrounds |
| `bg-gray-800` | Dark gray | Navigation bars |
| `bg-blue-500` | Blue | Primary buttons |
| `bg-green-500` | Green | Success buttons |
| `bg-red-500` | Red | Danger/delete |
| `bg-yellow-400` | Yellow | Warnings |

### Text Colors
| Class | Color | Common Use |
|-------|-------|------------|
| `text-white` | White | Dark backgrounds |
| `text-gray-600` | Medium gray | Body text |
| `text-gray-800` | Dark gray | Headings |
| `text-gray-900` | Darkest gray | Main headings |
| `text-blue-500` | Blue | Links, highlights |
| `text-green-600` | Green | Success messages |
| `text-red-500` | Red | Error messages |

**Color Combinations:**
- `bg-blue-500 text-white` - Primary button
- `bg-white text-gray-800` - Card content
- `bg-gray-800 text-white` - Dark navigation
- `bg-green-100 text-green-800` - Success alert

---

## 📝 TYPOGRAPHY

### Text Sizes
| Class | Size | Use Case |
|-------|------|----------|
| `text-xs` | 12px | Fine print |
| `text-sm` | 14px | Small text, captions |
| `text-base` | 16px | Body text (default) |
| `text-lg` | 18px | Large body text |
| `text-xl` | 20px | Subheadings |
| `text-2xl` | 24px | Section titles |
| `text-3xl` | 30px | Page headings |
| `text-4xl` | 36px | Hero headings |
| `text-5xl` | 48px | Large headings |

### Font Weight
| Class | Weight | Use Case |
|-------|--------|----------|
| `font-normal` | 400 | Body text |
| `font-medium` | 500 | Emphasis |
| `font-semibold` | 600 | Buttons, nav links |
| `font-bold` | 700 | Headings |
| `font-extrabold` | 800 | Large headings |

### Text Alignment
| Class | Effect |
|-------|--------|
| `text-left` | Left align (default) |
| `text-center` | Center align |
| `text-right` | Right align |
| `text-justify` | Justify text |

**Typography Patterns:**
- Body text: `text-base text-gray-700`
- Heading: `text-3xl font-bold text-gray-900`
- Subheading: `text-xl font-semibold text-gray-800`
- Caption: `text-sm text-gray-500`

---

## 📐 LAYOUT (Flexbox)

### Flex Container
| Class | Effect |
|-------|--------|
| `flex` | Enable flexbox |
| `flex-row` | Horizontal (default) |
| `flex-col` | Vertical stack |
| `flex-wrap` | Wrap items |

### Horizontal Alignment (justify-*)
| Class | Effect | Visual |
|-------|--------|--------|
| `justify-start` | Left align (default) | ●●●_____ |
| `justify-center` | Center items | ___●●●___ |
| `justify-end` | Right align | _____●●● |
| `justify-between` | Space between | ●___●___● |
| `justify-around` | Space around | _●__●__●_ |

### Vertical Alignment (items-*)
| Class | Effect |
|-------|--------|
| `items-start` | Top align |
| `items-center` | Center vertically |
| `items-end` | Bottom align |
| `items-stretch` | Stretch to fill |

### Gap (Spacing Between Items)
| Class | Spacing |
|-------|---------|
| `gap-2` | 8px between items |
| `gap-4` | 16px between items |
| `gap-6` | 24px between items |

**Common Flexbox Patterns:**
- Horizontal navigation: `flex justify-between items-center`
- Center content: `flex justify-center items-center`
- Vertical stack: `flex flex-col gap-4`
- Card row: `flex justify-between items-start`

---

## 📦 SIZING

### Width
| Class | Width | Use Case |
|-------|-------|----------|
| `w-32` | 128px | Small elements |
| `w-48` | 192px | Medium elements |
| `w-64` | 256px | Large elements |
| `w-full` | 100% | Full width |
| `w-1/2` | 50% | Half width |
| `w-1/3` | 33.33% | Third width |

### Max Width
| Class | Max Width | Use Case |
|-------|-----------|----------|
| `max-w-sm` | 384px | Small container |
| `max-w-md` | 448px | Medium container |
| `max-w-lg` | 512px | Large container |
| `max-w-xl` | 576px | XL container |
| `max-w-2xl` | 672px | 2XL (content) |
| `max-w-4xl` | 896px | 4XL (wide content) |
| `max-w-6xl` | 1152px | 6XL (full layout) |

### Height
| Class | Height |
|-------|--------|
| `h-16` | 64px |
| `h-24` | 96px |
| `h-32` | 128px |
| `h-48` | 192px |
| `h-64` | 256px |
| `h-screen` | 100vh (full viewport) |

**Sizing Patterns:**
- Centered container: `max-w-6xl mx-auto`
- Card: `max-w-md`
- Content area: `max-w-4xl mx-auto`
- Full-width section: `w-full`

---

## 📱 RESPONSIVE UTILITIES

### Breakpoints
| Prefix | Screen Size | Device |
|--------|-------------|--------|
| (none) | 0px+ | Mobile (all) |
| `sm:` | 640px+ | Large phones |
| `md:` | 768px+ | Tablets |
| `lg:` | 1024px+ | Laptops |
| `xl:` | 1280px+ | Desktops |

### Mobile-First Approach
Always start with mobile (no prefix), then add larger screen overrides.

**Examples:**
```
text-base md:text-lg lg:text-2xl
(mobile: 16px, tablet: 18px, desktop: 24px)

flex-col md:flex-row
(mobile: stack vertically, tablet+: horizontal)

grid-cols-1 md:grid-cols-2 lg:grid-cols-3
(mobile: 1 column, tablet: 2 columns, desktop: 3 columns)

p-4 md:p-8 lg:p-12
(mobile: 16px padding, tablet: 32px, desktop: 48px)
```

**Responsive Patterns:**
- Responsive text: `text-2xl md:text-3xl lg:text-4xl`
- Responsive grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Responsive flexbox: `flex flex-col md:flex-row`
- Responsive spacing: `p-4 md:p-6 lg:p-8`
- Hide on mobile: `hidden md:block`
- Mobile only: `block md:hidden`

---

## ✨ VISUAL EFFECTS

### Borders & Corners
| Class | Effect |
|-------|--------|
| `rounded` | 4px rounded corners |
| `rounded-lg` | 8px rounded corners |
| `rounded-full` | Fully round (circles) |
| `border` | 1px border |
| `border-2` | 2px border |
| `border-gray-300` | Border color |

### Shadows
| Class | Effect | Use Case |
|-------|--------|----------|
| `shadow` | Small shadow | Subtle elevation |
| `shadow-md` | Medium shadow | Cards |
| `shadow-lg` | Large shadow | Modals, prominent cards |
| `shadow-xl` | Extra large | Hero sections |

### Opacity
| Class | Opacity |
|-------|---------|
| `opacity-0` | Invisible |
| `opacity-50` | 50% transparent |
| `opacity-100` | Fully opaque |

**Visual Effect Patterns:**
- Card: `rounded-lg shadow-md`
- Button: `rounded hover:shadow-lg`
- Avatar: `rounded-full`
- Border card: `border-2 border-gray-200 rounded-lg`

---

## 🖱️ INTERACTIVE STATES

### Hover Effects
| Class | Effect |
|-------|--------|
| `hover:bg-blue-600` | Change background on hover |
| `hover:text-white` | Change text color on hover |
| `hover:shadow-lg` | Larger shadow on hover |

### Transitions
| Class | Effect |
|-------|--------|
| `transition-colors` | Smooth color transitions |
| `transition-all` | Smooth all transitions |
| `duration-300` | 300ms transition |

**Interactive Patterns:**
- Button: `bg-blue-500 hover:bg-blue-600 transition-colors`
- Card: `shadow-md hover:shadow-xl transition-shadow`
- Link: `text-gray-700 hover:text-blue-600 transition-colors`

---

## 🏗️ COMMON COMPONENT PATTERNS

### Button Styles
```
Primary:   px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600
Secondary: px-6 py-3 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300
Outline:   px-6 py-3 border-2 border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50
```

### Card Styles
```
Simple:    bg-white p-6 rounded-lg shadow-md
Hover:     bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow
Bordered:  bg-white p-6 rounded-lg border-2 border-gray-200
```

### Navigation
```
Dark:      bg-gray-800 text-white p-4
Light:     bg-white shadow-md p-4
Gradient:  bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4
```

### Grid Layouts
```
2 Column:  grid grid-cols-1 md:grid-cols-2 gap-6
3 Column:  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
4 Column:  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6
```

---

## 🎯 QUICK TIPS

**Finding Utilities:**
1. Check this cheatsheet
2. Ask chatPCC: "What Tailwind class does [X]?"
3. Use Tailwind documentation at /docs/tailwind/

**Common Mistakes:**
- ❌ `md-text-xl` → ✅ `md:text-xl` (don't forget colon)
- ❌ `p-30` → ✅ `p-8` (use scale, not pixels)
- ❌ `bg-blue` → ✅ `bg-blue-500` (need shade number)

**Best Practices:**
- Use consistent spacing (p-4, p-6, p-8 - not random)
- Stick to the scale (don't use p-7 or p-11)
- Mobile-first responsive (base class, then md:, lg:)
- Group related utilities for readability

**Testing Responsive:**
1. Open Chrome DevTools (F12)
2. Click device toggle (phone/tablet icon)
3. Drag viewport or select device
4. Watch utilities change at breakpoints

---

## 📚 RESTAURANT PROJECT EXAMPLES

**Menu Card:**
```html
<div class="bg-white p-6 rounded-lg shadow-md">
  <h3 class="text-2xl font-bold text-gray-800 mb-2">Burger</h3>
  <p class="text-gray-600 mb-4">Premium beef with toppings</p>
  <span class="text-3xl font-bold text-green-600">$12.99</span>
</div>
```

**Navigation Bar:**
```html
<nav class="bg-gray-800 text-white p-4">
  <div class="max-w-6xl mx-auto flex justify-between items-center">
    <div class="text-2xl font-bold">Restaurant</div>
    <div class="flex gap-6">
      <a href="#" class="hover:text-gray-300">Home</a>
      <a href="#" class="hover:text-gray-300">Menu</a>
    </div>
  </div>
</nav>
```

**Hero Section:**
```html
<section class="bg-blue-600 text-white py-20">
  <div class="max-w-4xl mx-auto text-center px-4">
    <h1 class="text-5xl font-bold mb-4">Welcome</h1>
    <p class="text-xl mb-8">Fresh food daily</p>
    <button class="px-8 py-4 bg-white text-blue-600 rounded-lg font-bold">
      Order Now
    </button>
  </div>
</section>
```

---

**Version:** 1.0 | **Created:** November 7, 2025 | **Tier:** 2
