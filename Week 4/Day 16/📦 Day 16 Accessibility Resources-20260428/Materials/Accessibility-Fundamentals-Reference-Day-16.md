# Accessibility Fundamentals Reference - Day 16

**Purpose**: Quick reference guide for web accessibility concepts and implementation
**Target**: Phase 1 Week 4 students learning accessibility best practices
**Reading Level**: 8th grade
**Format**: 3-4 pages printable

---

## ♿ What is Web Accessibility (a11y)?

**Definition**: Building websites that work for EVERYONE, including people with disabilities

**Why "a11y"?** → There are 11 letters between "A" and "Y" in "accessibility"

**Who Benefits:**
- 🦯 Blind users (screen readers)
- 🦻 Deaf users (captions, transcripts)
- 🖱️ Motor disabilities (keyboard-only navigation)
- 🎨 Color blind users (high contrast)
- 🧠 Cognitive disabilities (clear layouts)
- ✨ **EVERYONE** (captions in loud places, keyboard shortcuts, clear design)

---

## 📜 WCAG 2.1 Guidelines Quick Reference

**WCAG** = Web Content Accessibility Guidelines (official standard)

### Compliance Levels
- **Level A**: Minimum (very basic)
- **Level AA**: Standard ← **We aim for this** (90+ Lighthouse score)
- **Level AAA**: Enhanced (very difficult, rare)

### Four Principles (POUR)

| Principle | What It Means | Example |
|-----------|---------------|---------|
| **P** - Perceivable | Users can see or hear content | Alt text for images, captions for videos |
| **O** - Operable | Users can navigate and interact | Keyboard navigation works, links are clickable |
| **U** - Understandable | Content is clear and logical | Simple language, consistent navigation |
| **R** - Robust | Works with assistive technologies | Semantic HTML, valid code, ARIA support |

---

## 🏷️ Semantic HTML Elements

**Semantic** = HTML tags that describe their meaning, not just appearance

### Why Semantic HTML Matters
✅ Screen readers understand structure
✅ Better SEO (search engines)
✅ Easier to maintain code
✅ Accessibility built-in

### Essential Semantic Tags

```html
<!-- Page Structure -->
<header>    <!-- Top of page (logo, nav) -->
<nav>       <!-- Navigation menu -->
<main>      <!-- Primary content -->
<article>   <!-- Self-contained content (blog post, news article) -->
<section>   <!-- Thematic grouping of content -->
<aside>     <!-- Sidebar, related info -->
<footer>    <!-- Bottom of page (copyright, links) -->

<!-- Content Meaning -->
<h1> to <h6>  <!-- Headings (h1 is most important) -->
<p>           <!-- Paragraph -->
<ul>, <ol>, <li>  <!-- Lists -->
<strong>      <!-- Important text (bold) -->
<em>          <!-- Emphasized text (italic) -->
```

### Heading Hierarchy (CRITICAL!)

```html
✅ CORRECT - Logical order:
<h1>Restaurant Name</h1>
  <h2>Menu Section</h2>
    <h3>Appetizers</h3>
    <h3>Entrees</h3>
  <h2>About Us</h2>
    <h3>Our Story</h3>

❌ WRONG - Skips levels:
<h1>Restaurant Name</h1>
  <h4>Menu Section</h4>  ← Skipped h2 and h3!
```

**Rule**: Never skip heading levels. Go h1 → h2 → h3, not h1 → h4

---

## 🖼️ Alt Text for Images

**Purpose**: Describes images to blind users (screen readers read this aloud)

### Alt Text Rules

| Image Type | Alt Text Strategy | Example |
|------------|-------------------|---------|
| **Informative** (adds meaning) | Describe what's in image | `alt="Chef tossing pizza dough in wood-fired oven"` |
| **Functional** (clickable/link) | Describe action | `alt="View full menu and prices"` |
| **Decorative** (just looks nice) | Use empty alt | `alt=""` (not missing - empty string!) |
| **Text in image** | Include the text | `alt="Grand Opening - 50% Off All Pizzas This Week"` |

### Good vs Bad Alt Text

```html
<!-- ❌ BAD Examples -->
<img src="pizza.jpg" alt="image">  <!-- Too generic -->
<img src="pizza.jpg" alt="picture of food">  <!-- Not descriptive -->
<img src="pizza.jpg">  <!-- Missing alt - FAIL! -->

<!-- ✅ GOOD Examples -->
<img src="pizza.jpg" alt="Pepperoni pizza with fresh basil on wooden serving board">
<img src="background.jpg" alt="">  <!-- Decorative - empty alt is correct -->
```

### Service Industry Example (Restaurant Website)
```html
<!-- Menu item image -->
<img src="margherita-pizza.jpg"
     alt="Margherita pizza with fresh mozzarella, basil, and tomato sauce">

<!-- Hero background image (decorative) -->
<img src="restaurant-interior.jpg" alt="">

<!-- Logo with text -->
<img src="logo.png"
     alt="Joe's Pizza - Authentic New York Style Since 1995">
```

---

## 🏷️ Form Labels and Input Associations

**Purpose**: Connect labels to form inputs so screen readers announce them properly

### Label Patterns

```html
<!-- ✅ CORRECT: Label with "for" attribute matching input "id" -->
<label for="email">Email Address</label>
<input type="email" id="email" placeholder="you@example.com">

<!-- ❌ WRONG: No connection - screen reader doesn't know what input is for -->
<p>Email Address</p>
<input type="email" placeholder="you@example.com">

<!-- ✅ ALSO CORRECT: Label wrapping input -->
<label>
  Email Address
  <input type="email" placeholder="you@example.com">
</label>
```

### Service Industry Example (Job Application Form)
```html
<form>
  <label for="applicant-name">Full Name</label>
  <input type="text" id="applicant-name" required>

  <label for="position">Position Applying For</label>
  <select id="position">
    <option>Server</option>
    <option>Cook</option>
    <option>Cashier</option>
  </select>

  <label for="availability">Availability</label>
  <textarea id="availability" rows="3"></textarea>
</form>
```

---

## 🎯 ARIA Attributes

**ARIA** = Accessible Rich Internet Applications
**Purpose**: Adds extra accessibility information when semantic HTML isn't enough

### When to Use ARIA

```
FIRST RULE OF ARIA: DON'T USE ARIA!

Use semantic HTML first:
✅ <button> not <div role="button">
✅ <nav> not <div role="navigation">

Only use ARIA when semantic HTML doesn't exist or isn't enough
```

### Essential ARIA Attributes

#### 1. aria-label (Provides Accessible Name)

```html
<!-- Icon-only button (no visible text) -->
<button aria-label="Close menu">
  <span>×</span>  <!-- X symbol - meaningless without label -->
</button>

<!-- Icon-only link -->
<a href="#contact" aria-label="Email us">
  <svg><!-- envelope icon --></svg>
</a>
```

**When to Use**: Icon buttons, icon links, elements without visible text

#### 2. aria-labelledby (References Another Element as Label)

```html
<section aria-labelledby="menu-heading">
  <h2 id="menu-heading">Our Menu</h2>
  <p>Authentic Italian dishes...</p>
</section>
<!-- Screen reader announces: "Our Menu, region" -->
```

**When to Use**: Labeling sections with existing heading

#### 3. aria-describedby (Links to Additional Description)

```html
<label for="password">Password</label>
<input
  type="password"
  id="password"
  aria-describedby="password-requirements"
>
<p id="password-requirements">
  Must be at least 8 characters with one number and one special character
</p>
<!-- Screen reader reads label + description together -->
```

**When to Use**: Form inputs with requirements, error messages, help text

#### 4. aria-current (Indicates Current Page/Location)

```html
<nav>
  <a href="/" aria-current="page">Home</a>  <!-- You are here -->
  <a href="/menu">Menu</a>
  <a href="/contact">Contact</a>
</nav>
```

**When to Use**: Navigation showing current page

#### 5. aria-hidden (Hides Decorative Elements)

```html
<!-- Decorative icon that doesn't add meaning -->
<span aria-hidden="true" class="star-icon">★</span>
<span>Featured Item</span>
<!-- Screen reader skips star, only reads "Featured Item" -->
```

**When to Use**: Decorative icons, duplicated text, visual-only elements

#### 6. aria-expanded (Shows Collapsible State)

```html
<button
  aria-expanded="false"
  aria-controls="mobile-menu"
>
  Menu
</button>

<div id="mobile-menu" hidden>
  <!-- Menu content -->
</div>

<!-- When menu opens, JavaScript changes aria-expanded to "true" -->
```

**When to Use**: Dropdown menus, accordions, collapsible sections

#### 7. role (Defines Element Purpose)

```html
<!-- Only use if semantic HTML doesn't exist -->
<div role="navigation">  ← Use <nav> instead!
<div role="button">      ← Use <button> instead!

<!-- Rare valid use: -->
<div role="alert" aria-live="polite">
  Form submitted successfully!
</div>
```

**When to Use**: Complex interactions without semantic equivalent (rare)

---

## ⌨️ Keyboard Navigation

**Purpose**: Make your site work WITHOUT a mouse (some users can't use mice)

### Essential Keyboard Keys

| Key | Action | What It Does |
|-----|--------|--------------|
| **Tab** | Move forward | Go to next interactive element |
| **Shift+Tab** | Move backward | Go to previous interactive element |
| **Enter** | Activate | Click focused link or button |
| **Space** | Activate/Scroll | Activate focused button, scroll page down |
| **Escape** | Cancel/Close | Close modal, menu, or dialog |
| **Arrow keys** | Navigate | Move within menus, sliders, tabs |

### Focus Indicators (CRITICAL!)

**Focus Indicator** = Visual outline showing which element is selected

```html
<!-- ❌ BAD: Removes focus indicator - keyboard users lost -->
<a href="#menu" class="text-blue-600 focus:outline-none">
  Menu
</a>

<!-- ✅ GOOD: Clear focus indicator with Tailwind -->
<a href="#menu" class="text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
  Menu
</a>
```

### Tailwind Focus Classes

```
focus:ring-2                  → 2px ring around element
focus:ring-[color]            → Ring color (blue-500, white, etc.)
focus:ring-offset-2           → Space between element and ring
focus:ring-offset-[color]     → Offset background color

Example:
class="focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600"
       ↑ 2px ring  ↑ white    ↑ 2px space  ↑ blue shows through
```

### Common Keyboard Navigation Mistakes

```html
<!-- ❌ MISTAKE 1: Using div for clickable element -->
<div onclick="doSomething()">Click me</div>
<!-- Problem: Can't Tab to it, Enter doesn't work -->

<!-- ✅ FIX: Use real button -->
<button onclick="doSomething()">Click me</button>

<!-- ❌ MISTAKE 2: No focus indicator -->
<button class="bg-blue-600 text-white focus:outline-none">
  Submit
</button>
<!-- Problem: Can't see where focus is -->

<!-- ✅ FIX: Add visible focus ring -->
<button class="bg-blue-600 text-white focus:ring-2 focus:ring-blue-400">
  Submit
</button>

<!-- ❌ MISTAKE 3: Nested interactive elements -->
<button>
  <a href="#link">Click here</a>  <!-- Confusing! -->
</button>

<!-- ✅ FIX: Keep as siblings -->
<button>Click me</button>
<a href="#link">Or click here</a>
```

---

## 🎨 Color Contrast Requirements

**Purpose**: Ensure text is readable against background colors

### WCAG Contrast Ratios

| Text Type | Minimum Ratio | Example |
|-----------|---------------|---------|
| **Normal text** (< 18pt) | 4.5:1 | Black text on white = 21:1 ✅ |
| **Large text** (≥ 18pt or bold ≥ 14pt) | 3:1 | Gray text on white may fail ❌ |
| **UI components** (buttons, icons) | 3:1 | Light gray button outline may fail ❌ |

### Testing Contrast

**Lighthouse** tests contrast automatically:
- Green = Passes (good contrast)
- Red = Fails (contrast too low)

### Common Tailwind Contrast Issues

```html
<!-- ❌ BAD: text-gray-400 on white (ratio ~2.5:1 - FAILS) -->
<p class="text-gray-400">
  Low contrast text is hard to read
</p>

<!-- ✅ GOOD: text-gray-700 on white (ratio ~4.6:1 - PASSES) -->
<p class="text-gray-700">
  Good contrast text is easy to read
</p>

<!-- ❌ BAD: text-blue-300 on bg-blue-600 (may fail) -->
<div class="bg-blue-600 text-blue-300">
  Light blue on dark blue
</div>

<!-- ✅ GOOD: text-white on bg-blue-600 (passes) -->
<div class="bg-blue-600 text-white">
  White on dark blue
</div>
```

---

## 🚀 Chrome Lighthouse Quick Reference

**Lighthouse** = Built-in Chrome tool that audits accessibility automatically

### How to Run Lighthouse

1. Open your site in Chrome
2. Press F12 (open DevTools)
3. Click "Lighthouse" tab
4. Check only "Accessibility"
5. Click "Analyze page load"
6. Wait 10-30 seconds
7. Review score (0-100, aim for 90+)

### Score Interpretation

| Score | Quality | Status |
|-------|---------|--------|
| **90-100** | Excellent | ✅ Professional-level, WCAG compliant |
| **50-89** | Needs work | ⚠️ Some issues, keep improving |
| **0-49** | Poor | ❌ Many issues, requires major fixes |

### Top 5 Lighthouse Errors & Fixes

| Error | Why It Fails | How to Fix |
|-------|--------------|------------|
| **Images do not have alt attributes** | Screen readers can't describe images | Add `alt="description"` to every `<img>` |
| **Buttons do not have accessible name** | Icon buttons have no text | Add `aria-label="action"` to button |
| **Background and foreground colors do not have sufficient contrast** | Text too light to read | Use darker text or lighter background |
| **Links do not have discernible name** | Empty links or "click here" | Add descriptive text: "View our menu" |
| **[user-scalable="no"] is used** | Prevents mobile zoom | Remove `user-scalable=no` from viewport meta tag |

---

## ✅ Accessibility Testing Checklist

**Use this checklist to test your site**:

### Visual Check
- [ ] All images have alt text (or alt="" if decorative)
- [ ] Text has good contrast (use Lighthouse to verify)
- [ ] Headings follow logical order (h1 → h2 → h3, no skipping)
- [ ] Form inputs have visible labels

### Keyboard Navigation Check
- [ ] Click in address bar (resets focus)
- [ ] Press Tab - can you reach first interactive element?
- [ ] Press Tab repeatedly - can you reach ALL links, buttons, inputs?
- [ ] Can you SEE which element has focus? (visible outline/ring)
- [ ] Press Enter on focused links - do they navigate?
- [ ] Press Enter on focused buttons - do they activate?
- [ ] Press Shift+Tab - does focus move backwards?
- [ ] Tab order logical (top to bottom, left to right)?

### Screen Reader Check
- [ ] All images have descriptive alt text
- [ ] Icon-only buttons have aria-label
- [ ] Form inputs have associated labels
- [ ] Current page marked with aria-current="page"
- [ ] Decorative elements have aria-hidden="true"

### Lighthouse Audit Check
- [ ] Run Lighthouse accessibility audit
- [ ] Score is 90+ (professional quality)
- [ ] No critical errors remaining
- [ ] Contrast issues resolved
- [ ] Before/after screenshots saved

---

## 🍕 Service Industry Examples

### Restaurant Website Accessibility

```html
<!-- Accessible navigation -->
<nav aria-label="Main navigation">
  <a href="/" aria-current="page" class="focus:ring-2 focus:ring-white">Home</a>
  <a href="/menu" class="focus:ring-2 focus:ring-white">Menu</a>
  <a href="/contact" class="focus:ring-2 focus:ring-white">Contact</a>
</nav>

<!-- Accessible menu section -->
<section aria-labelledby="pizza-heading">
  <h2 id="pizza-heading">Specialty Pizzas</h2>

  <article>
    <img src="margherita.jpg"
         alt="Margherita pizza with fresh mozzarella, basil, and tomato sauce">
    <h3>Margherita</h3>
    <p>Fresh mozzarella, basil, and tomato sauce</p>
    <span>$14.99</span>
  </article>
</section>

<!-- Accessible reservation form -->
<form aria-label="Restaurant reservation form">
  <label for="guest-name">Your Name</label>
  <input type="text" id="guest-name" required>

  <label for="party-size">Number of Guests</label>
  <select id="party-size" required>
    <option>2</option>
    <option>4</option>
    <option>6</option>
  </select>

  <label for="date">Reservation Date</label>
  <input type="date" id="date" required>

  <button type="submit" class="focus:ring-2 focus:ring-blue-400">
    Reserve Table
  </button>
</form>
```

### Retail Store Accessibility

```html
<!-- Accessible product card -->
<article class="product-card">
  <img src="sneakers.jpg"
       alt="Red Nike Air Max sneakers, size 10, brand new condition">

  <h3>Nike Air Max - Red</h3>
  <p>Size: 10</p>
  <p class="text-gray-900">$89.99</p>  <!-- Good contrast -->

  <button aria-label="Add Nike Air Max Red size 10 to shopping cart"
          class="focus:ring-2 focus:ring-blue-500">
    Add to Cart
  </button>
</article>

<!-- Accessible search -->
<form role="search" aria-label="Product search">
  <label for="search-input" class="sr-only">Search products</label>
  <input type="search"
         id="search-input"
         placeholder="Search for products..."
         aria-describedby="search-help">
  <p id="search-help" class="text-sm text-gray-600">
    Try searching for shoes, clothing, or accessories
  </p>
  <button type="submit" aria-label="Submit search">
    <svg aria-hidden="true"><!-- magnifying glass icon --></svg>
  </button>
</form>
```

---

## 💡 Quick Tips

✅ **DO**:
- Use semantic HTML first (`<button>`, `<nav>`, `<header>`)
- Add alt text to all meaningful images
- Test with keyboard only (Tab, Enter, Shift+Tab)
- Make focus indicators visible and clear
- Run Lighthouse regularly to catch issues early

❌ **DON'T**:
- Use ARIA when semantic HTML exists
- Remove focus outlines without replacing them
- Use `<div>` or `<span>` for buttons or links
- Write alt text like "image" or "photo" (be descriptive!)
- Skip heading levels (h1 → h4 without h2, h3)

---

## 🆘 Common Mistakes

### Mistake 1: "Alt text doesn't matter"
**Reality**: 15% of users need alt text. Lighthouse will fail you. Employers check this.
**Fix**: Add descriptive alt text to every informative image, alt="" to decorative images.

### Mistake 2: "I'll add accessibility later"
**Reality**: Retrofitting accessibility is 10x harder than building it from the start.
**Fix**: Add semantic HTML, alt text, and keyboard support as you build.

### Mistake 3: "My site looks good, so it's accessible"
**Reality**: Visual appearance doesn't equal accessibility (screen readers can't see).
**Fix**: Test with keyboard, run Lighthouse, check ARIA and alt text.

### Mistake 4: "Focus outlines are ugly"
**Reality**: Removing them blocks keyboard users from navigating.
**Fix**: Keep focus indicators or replace with better-looking custom ones using Tailwind.

### Mistake 5: "ARIA makes things accessible"
**Reality**: Overusing ARIA creates more problems than it solves.
**Fix**: Use semantic HTML first. Only add ARIA when absolutely needed.

---

## 📚 Additional Resources

**For More Help**:
- Ask chatPCC: "Explain [accessibility concept] in simple terms"
- Review ARIA Attributes Guide (printed handout)
- Check Lighthouse Audit Workflow (printed guide)
- Test with Keyboard Navigation Checklist

**Remember**: Accessibility isn't optional - it's the law, it's the right thing to do, and it makes you more employable. Build accessible websites from the start!

---

**Document Version**: 1.0
**Created**: 2025-11-10
**Phase**: 1 - Digital Foundations
**Week**: 4 - Day 16
**Tier**: 2 (Limited Internet, Local Infrastructure)
