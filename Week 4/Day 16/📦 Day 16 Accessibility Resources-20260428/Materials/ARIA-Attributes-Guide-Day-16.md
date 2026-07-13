# ARIA Attributes Visual Guide - Day 16

**Purpose**: Visual instructional guide for understanding and implementing ARIA attributes
**Target**: Phase 1 Week 4 students learning web accessibility
**Reading Level**: 8th grade
**Format**: 3-4 pages, highly visual, poster-worthy

---

## 🎯 What is ARIA?

**ARIA** = **A**ccessible **R**ich **I**nternet **A**pplications

**In Plain English**: Special HTML attributes that help screen readers and assistive technologies understand what elements do and how they work.

**Analogy**: Think of ARIA like a waiter giving verbal cues at a restaurant:
- 👀 Sighted customers see the menu board
- 🔊 Blind customers need the waiter to explain: "Today's special is lasagna, and it's on the left side of the menu"

ARIA does the same thing for websites - it provides context and descriptions that sighted users get visually but blind users need verbally.

---

## ⚠️ The #1 Rule of ARIA

```
╔════════════════════════════════════════════╗
║  FIRST RULE OF ARIA: DON'T USE ARIA!      ║
║                                            ║
║  Use semantic HTML first:                 ║
║  ✅ <button> not <div role="button">      ║
║  ✅ <nav> not <div role="navigation">     ║
║  ✅ <header> not <div role="banner">      ║
║                                            ║
║  Only use ARIA when semantic HTML         ║
║  doesn't exist or isn't enough            ║
╚════════════════════════════════════════════╝
```

**Why?** Semantic HTML has accessibility built-in. ARIA is for filling gaps, not replacing good HTML.

---

## 🔄 How Screen Readers Interpret Content

### Visual Flowchart

```
┌─────────────────────────────────────────────────────┐
│  HTML Element (what you write)                      │
└────────────────┬────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────┐
│  Browser Accessibility Tree (what browser builds)   │
│  • Combines semantic HTML                           │
│  • Reads ARIA attributes                            │
│  • Creates accessible structure                     │
└────────────────┬────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────┐
│  Screen Reader (what assistive tech uses)           │
│  • Announces element type                           │
│  • Reads accessible name                            │
│  • Describes state (expanded, checked, etc.)        │
└────────────────┬────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────┐
│  User Hears: "Close menu, button"                   │
└─────────────────────────────────────────────────────┘
```

### Example Walkthrough

**Code You Write**:
```html
<button aria-label="Close menu">
  <span>×</span>
</button>
```

**What Happens**:
1. Browser sees `<button>` → knows it's a button (semantic HTML)
2. Browser sees `aria-label="Close menu"` → uses this as accessible name
3. Browser sees `<span>×</span>` → ignores for accessibility (visual only)
4. Screen reader announces: **"Close menu, button"**
5. User knows: "This is a button that will close the menu"

**Without ARIA**:
```html
<button>
  <span>×</span>
</button>
```
- Screen reader announces: **"Times, button"** or **"Button"** (not helpful!)

---

## 🏷️ Common ARIA Attributes

### 1. aria-label (Provides Accessible Name)

**Use When**: Element has no visible text (icon buttons, icon links)

**Visual Diagram**:
```
┌─────────────────────────┐
│ [×]  ← Icon button      │  What user SEES
└─────────────────────────┘

Screen reader hears: ???  ← Without aria-label

┌─────────────────────────┐
│ <button                 │
│   aria-label=           │
│   "Close menu">         │  What you WRITE
│   <span>×</span>        │
│ </button>               │
└─────────────────────────┘

Screen reader hears:
"Close menu, button" ✅   ← With aria-label
```

**Examples**:

```html
<!-- Icon-only search button -->
<button aria-label="Search products">
  <svg><!-- magnifying glass icon --></svg>
</button>
→ Screen reader says: "Search products, button"

<!-- Icon-only social media link -->
<a href="https://facebook.com" aria-label="Follow us on Facebook">
  <svg><!-- Facebook icon --></svg>
</a>
→ Screen reader says: "Follow us on Facebook, link"

<!-- Menu toggle button -->
<button aria-label="Open navigation menu">
  <span class="hamburger-icon">☰</span>
</button>
→ Screen reader says: "Open navigation menu, button"
```

---

### 2. aria-labelledby (References Another Element as Label)

**Use When**: You want to label an element using text that already exists elsewhere

**Visual Diagram**:
```
┌─────────────────────────────────────┐
│  Our Menu  ← h2 heading (id="menu") │
│                                      │
│  • Pizza                             │
│  • Pasta                             │
│  • Salads                            │
└─────────────────────────────────────┘

<section aria-labelledby="menu">
  <h2 id="menu">Our Menu</h2>
  ...content...
</section>

aria-labelledby="menu" says:
"Use the text from element with id='menu' as my label"

Screen reader announces:
"Our Menu, region" ✅
```

**Examples**:

```html
<!-- Labeling section with its heading -->
<section aria-labelledby="about-heading">
  <h2 id="about-heading">About Our Restaurant</h2>
  <p>We've been serving authentic Italian food since 1995...</p>
</section>
→ Screen reader says: "About Our Restaurant, region"

<!-- Labeling form section -->
<fieldset aria-labelledby="contact-legend">
  <legend id="contact-legend">Contact Information</legend>
  <input type="text" placeholder="Name">
  <input type="email" placeholder="Email">
</fieldset>
→ Screen reader says: "Contact Information, group"
```

**aria-label vs aria-labelledby**:
- `aria-label="text"` → You write the label text directly
- `aria-labelledby="id"` → You reference existing text by ID

---

### 3. aria-describedby (Links to Additional Description)

**Use When**: Element needs extra explanation (error messages, help text, requirements)

**Visual Diagram**:
```
┌────────────────────────────────────────────┐
│  Password: [____________]  ← Input field   │
│                                             │
│  Must be at least 8 characters with        │
│  one number and one special character      │
│  ↑ Additional description (id="pwd-req")   │
└────────────────────────────────────────────┘

<input
  type="password"
  id="password"
  aria-describedby="pwd-req"
>
<p id="pwd-req">
  Must be at least 8 characters with one number
  and one special character
</p>

Screen reader reads BOTH:
1. "Password, edit text, secure" (from input)
2. "Must be at least 8 characters..." (from description)
```

**Examples**:

```html
<!-- Password requirements -->
<label for="password">Password</label>
<input
  type="password"
  id="password"
  aria-describedby="password-help"
>
<p id="password-help" class="text-sm text-gray-600">
  Must be at least 8 characters with one number
</p>

<!-- Error message -->
<label for="email">Email</label>
<input
  type="email"
  id="email"
  aria-describedby="email-error"
  aria-invalid="true"
>
<p id="email-error" class="text-red-600">
  Please enter a valid email address
</p>

<!-- Help text for form -->
<label for="phone">Phone Number</label>
<input
  type="tel"
  id="phone"
  aria-describedby="phone-format"
>
<p id="phone-format" class="text-sm">
  Format: (555) 123-4567
</p>
```

---

### 4. aria-current (Indicates Current Location)

**Use When**: Showing which page/section/step user is currently on

**Visual Diagram**:
```
Navigation:
┌─────────────────────────────────────┐
│ [Home]  Menu  Contact  About        │
│  ↑ You are here                     │
└─────────────────────────────────────┘

<nav>
  <a href="/" aria-current="page">Home</a>
  <a href="/menu">Menu</a>
  <a href="/contact">Contact</a>
</nav>

Screen reader announces Home as:
"Home, current page, link" ✅

Other links: "Menu, link" (no "current")
```

**Values for aria-current**:
- `"page"` - Current page in navigation
- `"step"` - Current step in multi-step process
- `"location"` - Current location in breadcrumbs
- `"date"` - Current date in calendar
- `"true"` - Generic current item

**Examples**:

```html
<!-- Website navigation -->
<nav aria-label="Main navigation">
  <a href="/" aria-current="page">Home</a>
  <a href="/menu">Menu</a>
  <a href="/contact">Contact</a>
</nav>

<!-- Breadcrumbs -->
<nav aria-label="Breadcrumb">
  <a href="/">Home</a> /
  <a href="/menu">Menu</a> /
  <span aria-current="location">Pizzas</span>
</nav>

<!-- Multi-step form -->
<ol>
  <li><a href="#step1">Account Info</a></li>
  <li aria-current="step">Payment Details ← You are here</li>
  <li>Confirmation</li>
</ol>
```

---

### 5. aria-hidden (Hides Elements from Screen Readers)

**Use When**: Element is decorative or duplicates information visually but shouldn't be read aloud

**Visual Diagram**:
```
What User Sees:
┌──────────────────────────┐
│ ★ Featured Item          │
│ ↑ decorative star        │
└──────────────────────────┘

<span aria-hidden="true">★</span>
<span>Featured Item</span>

Screen reader ONLY hears: "Featured Item"
(Star is hidden, not announced)

Why? Star is visual decoration. "Featured Item" already
conveys the meaning. Reading "star Featured Item" is noise.
```

**Examples**:

```html
<!-- Decorative icons -->
<button>
  <span aria-hidden="true" class="icon">🔍</span>
  Search
</button>
→ Screen reader says: "Search, button" (skips emoji)

<!-- Icon font (Font Awesome, etc.) -->
<a href="/cart">
  <i class="fa fa-shopping-cart" aria-hidden="true"></i>
  Shopping Cart (3 items)
</a>
→ Screen reader says: "Shopping Cart (3 items), link"

<!-- Decorative background text -->
<div class="hero">
  <h1 aria-hidden="true" class="decorative-text">PIZZA</h1>
  <h1>Joe's Authentic Italian Pizza</h1>
</div>
→ Screen reader only reads: "Joe's Authentic Italian Pizza"
```

**Warning**: Don't hide important content! Only decorative elements.

---

### 6. aria-expanded (Shows Collapsible State)

**Use When**: Element can expand/collapse (dropdowns, accordions, mobile menus)

**Visual Diagram**:
```
CLOSED STATE:
┌──────────────────┐
│ Menu [▼]         │  aria-expanded="false"
└──────────────────┘

<button aria-expanded="false" aria-controls="menu-items">
  Menu
</button>
<ul id="menu-items" hidden>
  ...menu items...
</ul>

Screen reader: "Menu, button, collapsed"

───────────────────────────────────────

OPEN STATE:
┌──────────────────┐
│ Menu [▲]         │  aria-expanded="true"
│ • Home           │
│ • About          │
│ • Contact        │
└──────────────────┘

<button aria-expanded="true" aria-controls="menu-items">
  Menu
</button>
<ul id="menu-items">
  ...menu items...
</ul>

Screen reader: "Menu, button, expanded"
```

**Examples**:

```html
<!-- Mobile menu toggle (closed) -->
<button
  aria-expanded="false"
  aria-controls="mobile-nav"
  aria-label="Open navigation menu"
>
  ☰ Menu
</button>
<nav id="mobile-nav" hidden>
  <!-- nav links -->
</nav>

<!-- When menu opens (JavaScript changes this): -->
<button
  aria-expanded="true"
  aria-controls="mobile-nav"
  aria-label="Close navigation menu"
>
  × Menu
</button>
<nav id="mobile-nav">
  <!-- nav links now visible -->
</nav>

<!-- Accordion section -->
<button
  aria-expanded="false"
  aria-controls="faq-answer-1"
>
  What are your hours?
</button>
<div id="faq-answer-1" hidden>
  We're open Monday-Sunday, 11am-10pm
</div>
```

**Important**: JavaScript must update aria-expanded when state changes!

---

### 7. role (Defines Element Purpose)

**Use When**: No semantic HTML exists for your use case (rare!)

**Visual Diagram**:
```
Prefer Semantic HTML:
✅ <nav>              instead of <div role="navigation">
✅ <button>           instead of <div role="button">
✅ <main>             instead of <div role="main">

Only use role when semantic HTML doesn't exist:
<div role="alert">     ← No <alert> tag exists
<div role="status">    ← No <status> tag exists
<div role="tooltip">   ← No <tooltip> tag exists
```

**Common Roles**:

| Role | Purpose | Example |
|------|---------|---------|
| `alert` | Important message needing immediate attention | Error notifications |
| `status` | Status update (less urgent) | "Saving..." message |
| `search` | Search form | Search input/button group |
| `banner` | Site header (but use `<header>` instead!) | Top of page |
| `navigation` | Navigation menu (but use `<nav>` instead!) | Menu links |
| `contentinfo` | Site footer (but use `<footer>` instead!) | Bottom of page |

**Examples**:

```html
<!-- Alert message (valid use) -->
<div role="alert" class="bg-red-100 text-red-800 p-4">
  Error: Please fill in all required fields
</div>
→ Screen reader announces immediately

<!-- Status message (valid use) -->
<div role="status" aria-live="polite">
  Saving changes...
</div>
→ Screen reader announces when convenient

<!-- Search form (valid use) -->
<div role="search">
  <label for="search">Search</label>
  <input type="search" id="search">
  <button>Search</button>
</div>

<!-- ❌ WRONG: Using role when semantic HTML exists -->
<div role="button" onclick="submit()">
  Submit
</div>

<!-- ✅ RIGHT: Use semantic button -->
<button onclick="submit()">
  Submit
</button>
```

---

## ❌ Common ARIA Mistakes

### Mistake 1: Using ARIA When Semantic HTML Works

```html
<!-- ❌ WRONG: -->
<div role="button" onclick="doSomething()" tabindex="0">
  Click me
</div>

<!-- ✅ RIGHT: -->
<button onclick="doSomething()">
  Click me
</button>
```

**Why Wrong?** `<button>` already has role="button" built-in, plus keyboard support. Don't recreate what HTML provides.

---

### Mistake 2: Adding ARIA to Everything

```html
<!-- ❌ WRONG: Too much ARIA! -->
<nav role="navigation" aria-label="Main navigation">
  <a href="/" aria-label="Home link">
    <span aria-label="Home text">Home</span>
  </a>
</nav>
→ Screen reader says: "Main navigation, navigation, Home link, link, Home text"
   (Annoying repetition!)

<!-- ✅ RIGHT: Semantic HTML + minimal ARIA -->
<nav aria-label="Main navigation">
  <a href="/">Home</a>
</nav>
→ Screen reader says: "Main navigation, navigation, Home, link"
```

---

### Mistake 3: Empty or Useless ARIA

```html
<!-- ❌ WRONG: Empty aria-label -->
<button aria-label="">
  Submit
</button>

<!-- ❌ WRONG: Aria-label repeats what's already there -->
<button aria-label="button">
  Submit
</button>
→ Screen reader says: "button, button" (duplicate!)

<!-- ✅ RIGHT: No ARIA needed - button text is clear -->
<button>
  Submit
</button>
```

---

### Mistake 4: Using Incorrect ARIA Attributes

```html
<!-- ❌ WRONG: These don't exist! -->
<button role="click">Click me</button>
<div aria-name="Section">...</div>
<button aria-onclick="doSomething()">Click</button>

<!-- ✅ RIGHT: Correct attributes -->
<button>Click me</button>  <!-- No role needed -->
<div aria-label="Section">...</div>  <!-- aria-label not aria-name -->
<button onclick="doSomething()">Click</button>  <!-- onclick not aria-onclick -->
```

---

## 🎯 Practice Exercise: Fix This Inaccessible Button

**Problem**:
```html
<div class="close-button" onclick="closeMenu()">
  ×
</div>
```

**Issues**:
1. Using `<div>` instead of `<button>` (can't Tab to it)
2. No accessible name (× symbol meaningless to screen readers)
3. No keyboard support (Enter key won't work)

**Your Solution** (write before checking answer):
```html



```

<details>
<summary>Click to See Answer</summary>

**Solution**:
```html
<button
  class="close-button"
  onclick="closeMenu()"
  aria-label="Close menu"
>
  ×
</button>
```

**What Fixed**:
1. ✅ `<button>` instead of `<div>` (keyboard accessible)
2. ✅ `aria-label="Close menu"` gives accessible name
3. ✅ Button works with Tab, Enter, and Space keys automatically

**Even Better** (if using Tailwind):
```html
<button
  onclick="closeMenu()"
  aria-label="Close menu"
  class="text-2xl hover:text-gray-700 focus:ring-2 focus:ring-blue-500"
>
  ×
</button>
```
Now has visible focus indicator too!
</details>

---

## 📋 Quick ARIA Decision Tree

```
Is there visible text describing the element?
    ↓ YES → No ARIA needed
    ↓ NO
    ↓
Is there semantic HTML for this element?
    ↓ YES → Use semantic HTML, maybe add aria-label if needed
    ↓ NO
    ↓
Does element need an accessible name?
    ↓ YES → Use aria-label="description"
    ↓
Is there existing text you can reference?
    ↓ YES → Use aria-labelledby="id"
    ↓
Does element need extra description?
    ↓ YES → Use aria-describedby="id"
    ↓
Is element decorative only?
    ↓ YES → Use aria-hidden="true"
    ↓
Does element expand/collapse?
    ↓ YES → Use aria-expanded="true/false"
    ↓
Is this the current page/step?
    ↓ YES → Use aria-current="page/step/location"
```

---

## 💡 When to Use Each ARIA Attribute

| Situation | ARIA Attribute to Use | Example |
|-----------|------------------------|---------|
| Icon-only button | `aria-label` | Close button (×) |
| Icon-only link | `aria-label` | Social media links |
| Label section with its heading | `aria-labelledby` | Section with h2 |
| Add help text to input | `aria-describedby` | Password requirements |
| Show current page | `aria-current="page"` | Navigation active link |
| Hide decorative element | `aria-hidden="true"` | Decorative icons |
| Show dropdown state | `aria-expanded` | Mobile menu toggle |
| Define custom element | `role` | Alert notifications |

---

## 🆘 Getting Help

**Ask chatPCC**:
- "What ARIA attribute should I use for [describe element]?"
- "Is this the correct ARIA usage? [paste code]"
- "Explain the difference between aria-label and aria-labelledby"

**Check Resources**:
- Accessibility Fundamentals Reference (Day 16)
- Lighthouse Audit Guide (tells you what's wrong)
- Keyboard Navigation Checklist

**Remember**: When in doubt, use semantic HTML first. Only add ARIA when HTML isn't enough!

---

**Document Version**: 1.0
**Created**: 2025-11-10
**Phase**: 1 - Digital Foundations
**Week**: 4 - Day 16
**Tier**: 2 (Limited Internet, Local Infrastructure)
