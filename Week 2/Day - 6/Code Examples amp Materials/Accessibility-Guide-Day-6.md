# Accessibility Basics Guide - Day 6

**Making the Web Work for Everyone**

---

## 🌟 What is Web Accessibility?

**Web accessibility** means making websites usable by EVERYONE, including people with disabilities.

### Who Benefits from Accessibility?

- **Blind users**: Use screen readers that read websites aloud
- **Low vision users**: Need high contrast and large text
- **Deaf users**: Need captions and transcripts for audio/video
- **Motor disabilities**: Use keyboard-only navigation (no mouse)
- **Cognitive disabilities**: Need clear, simple language and layouts

**Important Statistic**: **1 in 4 adults** has some form of disability. That's 25% of potential users!

---

## 🍔 Real-World Analogy: The Braille Menu

Imagine a restaurant that ONLY has printed menus. A blind customer walks in hungry but can't order because they can't read the menu. Frustrating, right?

Now imagine the restaurant ALSO has a **Braille menu**. Same food, same prices, but accessible to blind customers. The Braille menu doesn't change the food—it just makes it available to everyone.

**That's what web accessibility is**:
- Semantic HTML = The Braille menu of the web
- Alt text = Describing the images for people who can't see them
- ARIA labels = Extra information for assistive technology
- Proper heading hierarchy = Table of contents that screen readers can navigate

**You're not making a separate website—you're making ONE website that works for EVERYONE.**

---

## 🖼️ Alt Text for Images

### What is Alt Text?

**Alt text** (alternative text) is a description of an image that screen readers read aloud to blind users.

### Syntax:
```html
<img src="pizza.jpg" alt="Large pepperoni pizza with melted cheese and fresh basil">
```

The `alt` attribute describes what's IN the image.

---

### The Phone Test

**Imagine describing an image to a friend over the phone. What would you say?**

That's your alt text!

**Example**:
- Photo of your restaurant's outdoor patio with customers dining at sunset
- **Phone description**: "Customers enjoying dinner on the outdoor patio at sunset"
- **Alt text**: `alt="Customers enjoying dinner on the outdoor patio at sunset"`

---

### Alt Text Rules

#### Rule 1: Every Meaningful Image Needs Alt Text

**Bad** (missing alt):
```html
<img src="logo.png">
```

**Good** (has alt):
```html
<img src="logo.png" alt="Joe's Pizza logo">
```

**Why**: Screen readers skip images without alt text or say "image" with no description

---

#### Rule 2: Describe What's Important in Context

**Bad** (filename as alt):
```html
<img src="IMG_3847.jpg" alt="IMG_3847.jpg">
```

**Bad** (generic):
```html
<img src="chef.jpg" alt="image">
```

**Good** (descriptive):
```html
<img src="chef.jpg" alt="Chef Marco tossing pizza dough in the kitchen">
```

**Why**: "IMG_3847.jpg" is unhelpful. "Chef tossing pizza dough" paints a picture.

---

#### Rule 3: Don't Say "Image of" or "Picture of"

**Bad** (redundant):
```html
<img src="restaurant.jpg" alt="Image of restaurant exterior">
```

**Good** (concise):
```html
<img src="restaurant.jpg" alt="Restaurant exterior with red awning and outdoor seating">
```

**Why**: Screen readers already announce "image" before reading alt text

---

#### Rule 4: Keep It Under 125 Characters

**Bad** (too long):
```html
<img src="pizza.jpg" alt="This is a large pepperoni pizza that we make fresh daily using authentic Italian techniques passed down through generations with hand-tossed dough and locally sourced mozzarella cheese from farms in upstate New York along with organic tomatoes and fresh basil from our garden">
```

**Good** (concise):
```html
<img src="pizza.jpg" alt="Large pepperoni pizza with melted cheese and fresh basil">
```

**Why**: Screen readers may truncate very long alt text

---

#### Rule 5: Decorative Images Get Empty Alt

**When to use `alt=""`** (empty, not missing):
- Decorative borders or spacer images
- Background patterns
- Icons that have text labels next to them
- Images that add NO information (purely visual)

**Example**:
```html
<!-- Decorative separator line -->
<img src="decorative-line.png" alt="">

<!-- Icon with text label (text provides the info) -->
<img src="phone-icon.png" alt=""> Call us: (555) 123-4567
```

**Important**: Empty alt `alt=""` is DIFFERENT from missing alt (which is an error)

---

### Alt Text Examples by Type

#### Logo:
```html
<img src="logo.png" alt="Joe's Pizza logo">
```

#### Product Photo:
```html
<img src="margherita-pizza.jpg" alt="Margherita pizza with fresh mozzarella, basil, and tomato sauce">
```

#### Person Photo:
```html
<img src="chef-joe.jpg" alt="Chef Joe smiling in the restaurant kitchen">
```

#### Location Photo:
```html
<img src="storefront.jpg" alt="Joe's Pizza storefront with red awning at 123 Main Street">
```

#### Decorative:
```html
<img src="background-pattern.png" alt="">
```

---

## 🏷️ ARIA Labels

### What is ARIA?

**ARIA** = Accessible Rich Internet Applications

ARIA attributes add extra information for screen readers when native HTML doesn't provide enough context.

**Important Rule**: **Use native HTML first, ARIA only when needed!**

---

### When to Use ARIA Labels

#### Situation 1: Multiple Navigation Menus

If you have multiple `<nav>` elements, screen readers can't tell them apart. Use `aria-label` to distinguish:

```html
<!-- Main navigation in header -->
<nav aria-label="Main navigation">
  <ul>
    <li><a href="index.html">Home</a></li>
    <li><a href="menu.html">Menu</a></li>
    <li><a href="about.html">About</a></li>
  </ul>
</nav>

<!-- Secondary navigation in footer -->
<nav aria-label="Footer navigation">
  <ul>
    <li><a href="privacy.html">Privacy</a></li>
    <li><a href="terms.html">Terms</a></li>
  </ul>
</nav>
```

**Screen reader announces**:
- "Main navigation region with 3 links"
- "Footer navigation region with 2 links"

---

#### Situation 2: Icon-Only Buttons

Icons alone are confusing to screen reader users:

**Bad** (icon without label):
```html
<button>✕</button>
```
**Screen reader says**: "Button, X"

**Good** (icon with aria-label):
```html
<button aria-label="Close menu">✕</button>
```
**Screen reader says**: "Close menu, button"

---

#### Situation 3: Search Input Without Visible Label

**Bad** (no label):
```html
<input type="search" placeholder="Search...">
```

**Good** (aria-label provides label):
```html
<input type="search" aria-label="Search products" placeholder="Search...">
```

**Why**: Placeholders disappear when typing; screen readers need permanent labels

---

### When NOT to Use ARIA

❌ **Don't use ARIA when native HTML already works**:

**Bad** (unnecessary ARIA):
```html
<nav role="navigation" aria-label="Navigation">
  <a href="home.html" role="link">Home</a>
</nav>
```

**Good** (native HTML is enough):
```html
<nav aria-label="Main navigation">
  <a href="home.html">Home</a>
</nav>
```

**Why**: `<nav>` already tells screen readers it's navigation. `<a>` already tells screen readers it's a link. Don't add redundant ARIA.

---

## 🔢 Heading Hierarchy (h1-h6)

### Why Headings Matter for Accessibility

**Screen reader users navigate by headings**, jumping from heading to heading to find content quickly—like a table of contents.

If your headings are broken (wrong order, skipped levels), navigation breaks.

---

### The Restaurant Menu Hierarchy

Think of headings like organizing a restaurant menu:

```
h1: Joe's Pizza Menu                 (ONE main title)
  h2: Appetizers                     (Major section)
    h3: Classic Appetizers           (Subsection)
      h4: Garlic Bread               (Item)
      h4: Mozzarella Sticks          (Item)
    h3: Specialty Appetizers         (Subsection)
      h4: Bruschetta                 (Item)
  h2: Pizzas                         (Major section)
    h3: Classic Pizzas               (Subsection)
    h3: Specialty Pizzas             (Subsection)
  h2: Desserts                       (Major section)
```

**Notice**:
- ONE h1 (the main menu title)
- h2 for major sections (Appetizers, Pizzas, Desserts)
- h3 for subsections within each h2
- h4 for items within h3
- Never skip levels (don't go h2 → h5)

---

### Heading Hierarchy Rules

#### Rule 1: ONE h1 Per Page

**Bad** (multiple h1s):
```html
<h1>About Joe's Pizza</h1>
<h1>Our Story</h1>
<h1>Our Values</h1>
```

**Good** (one h1, then h2s):
```html
<h1>About Joe's Pizza</h1>
<h2>Our Story</h2>
<h2>Our Values</h2>
```

**Why**: The h1 is the MAIN page title. Everything else is h2-h6.

---

#### Rule 2: Don't Skip Levels

**Bad** (skips h2 and h3):
```html
<h1>About Joe's Pizza</h1>
<h4>Our Story</h4>
```

**Good** (proper progression):
```html
<h1>About Joe's Pizza</h1>
<h2>Our Story</h2>
```

**Why**: Screen readers let users jump by heading level. Skipping levels breaks navigation.

---

#### Rule 3: Headings Describe Structure, Not Visual Size

**Bad** (using headings for styling):
```html
<h1>Main Title</h1>
<h5>This is just smaller text</h5> <!-- Using h5 for size only -->
```

**Good** (use CSS for visual size):
```html
<h1>Main Title</h1>
<h2 style="font-size: 14px;">Subtitle with proper hierarchy</h2>
```

**Why**: Headings create document structure. Use CSS to change appearance.

---

### Correct Heading Example

```html
<body>
  <!-- ONE h1 = page title -->
  <h1>About Joe's Pizza</h1>

  <!-- h2 = major section -->
  <h2>Our Story</h2>
  <p>Joe's Pizza started in 1985...</p>

  <!-- h3 = subsection of Our Story -->
  <h3>The Early Years</h3>
  <p>In a small Brooklyn kitchen...</p>

  <!-- h3 = another subsection of Our Story -->
  <h3>Growing the Business</h3>
  <p>By 1990, we had three locations...</p>

  <!-- h2 = another major section -->
  <h2>Our Values</h2>

  <!-- h3 = subsection of Our Values -->
  <h3>Quality Ingredients</h3>
  <p>We source from local farms...</p>

  <!-- h3 = another subsection of Our Values -->
  <h3>Community Matters</h3>
  <p>We give back 5% of profits...</p>
</body>
```

**Outline View** (what screen readers see):
```
h1: About Joe's Pizza
  h2: Our Story
    h3: The Early Years
    h3: Growing the Business
  h2: Our Values
    h3: Quality Ingredients
    h3: Community Matters
```

Perfect hierarchy!

---

## 🧭 How Screen Readers Navigate

### Screen Reader Shortcuts (NVDA/VoiceOver)

Users can press keys to jump:
- **H key**: Jump to next heading (any level)
- **1-6 keys**: Jump to specific heading level (1 = h1, 2 = h2, etc.)
- **K key**: Jump to next link
- **B key**: Jump to next button
- **R key**: Jump to next region (header, nav, main, footer)

**If your semantic HTML is correct**, screen readers can navigate quickly:
- "Jump to main content" → lands in `<main>`
- "Jump to navigation" → lands in `<nav>`
- "Next heading" → jumps to next `<h2>` or `<h3>`

**If your HTML is div soup**, screen readers say "Div. Div. Div." - useless!

---

## 📊 Visual: Semantic HTML for Screen Readers

```
┌─────────────────────────────────────────────┐
│ <header> - "Header region"                 │
│   <h1>Joe's Pizza</h1>                      │
│   "Heading level 1: Joe's Pizza"            │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ <nav aria-label="Main navigation">         │
│   "Main navigation region with 3 links"    │
│   <a href="index.html">Home</a>             │
│   "Link: Home"                              │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ <main> - "Main content region"             │
│   <article>                                 │
│     <h2>Our Story</h2>                      │
│     "Heading level 2: Our Story"            │
│     <p>Founded in 1985...</p>               │
│     "Founded in 1985..."                    │
│   </article>                                │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ <footer> - "Content info region"           │
│   <p>© 2025 Joe's Pizza</p>                 │
│   "Copyright 2025 Joe's Pizza"              │
└─────────────────────────────────────────────┘
```

**With semantic HTML**: Screen readers announce regions, headings, and roles clearly.

**Without semantic HTML** (all divs): Screen readers just say "Div. Div. Div. Text. Div."

---

## ✅ Accessibility Checklist

Use this checklist for EVERY HTML page you build:

### Images:
- [ ] All images have `alt` attribute (even decorative ones use `alt=""`)
- [ ] Alt text describes what's IN the image (not the filename)
- [ ] Alt text is concise (under 125 characters)
- [ ] No "image of" or "picture of" phrases

### Headings:
- [ ] Page has ONE `<h1>` (main page title)
- [ ] Heading hierarchy doesn't skip levels (h1 → h2 → h3, not h1 → h4)
- [ ] Every `<section>` has a heading (h2-h6)
- [ ] Headings describe content structure (not used for styling only)

### Semantic HTML:
- [ ] Used `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>` instead of divs
- [ ] Only ONE `<main>` element per page
- [ ] Navigation uses `<nav>` with `aria-label` if multiple nav menus
- [ ] Content is in semantic elements (not all in divs)

### ARIA:
- [ ] Used `aria-label` for multiple navigation menus
- [ ] Icon-only buttons have `aria-label`
- [ ] Did NOT add redundant ARIA where native HTML works

### Testing:
- [ ] Tested with keyboard navigation (Tab key only, no mouse)
- [ ] Tested with screen reader (NVDA on Windows or VoiceOver on Mac)
- [ ] Validated HTML with W3C validator (zero errors)

---

## 🎯 Decision Tree: Which Accessibility Feature When?

```
START: I have content to mark up

↓
Does it have an IMAGE?
├─ YES → Add descriptive alt text
│         Is it decorative only?
│         ├─ YES → Use alt=""
│         └─ NO → Describe the image content
└─ NO → Continue

↓
Is it a HEADING (title/section header)?
├─ YES → Use h1-h6 in proper hierarchy
│         Is it the main page title?
│         ├─ YES → Use <h1> (only ONE per page)
│         └─ NO → Use h2-h6 based on level
└─ NO → Continue

↓
Is it NAVIGATION links?
├─ YES → Wrap in <nav>
│         Multiple nav menus?
│         ├─ YES → Add aria-label to distinguish
│         └─ NO → Just <nav> is fine
└─ NO → Continue

↓
Is it a BUTTON with only an icon?
├─ YES → Add aria-label describing the action
└─ NO → Continue

↓
Is it a meaningful SECTION of content?
├─ YES → Use semantic element
│         └─ Refer to Semantic HTML Reference guide
└─ NO → Use <div> for styling only
```

---

## 🔴 Common Accessibility Mistakes

### Mistake 1: Missing Alt Text

**Problem**:
```html
<img src="pizza.jpg">
```

**Why it's wrong**: Screen readers skip it or say "image" with no description

**Fix**:
```html
<img src="pizza.jpg" alt="Pepperoni pizza with fresh basil">
```

---

### Mistake 2: Using Filename as Alt Text

**Problem**:
```html
<img src="IMG_2047.jpg" alt="IMG_2047.jpg">
```

**Why it's wrong**: "Image IMG underscore 2047 dot jpg" is meaningless

**Fix**:
```html
<img src="IMG_2047.jpg" alt="Restaurant outdoor seating area with umbrellas">
```

---

### Mistake 3: Multiple h1 Tags

**Problem**:
```html
<h1>About Us</h1>
<h1>Our Story</h1>
<h1>Our Team</h1>
```

**Why it's wrong**: Screen readers think there are three separate pages

**Fix**:
```html
<h1>About Us</h1>
<h2>Our Story</h2>
<h2>Our Team</h2>
```

---

### Mistake 4: Skipping Heading Levels

**Problem**:
```html
<h1>Main Title</h1>
<h4>Subsection</h4> <!-- Skipped h2 and h3 -->
```

**Why it's wrong**: Screen reader navigation by heading level breaks

**Fix**:
```html
<h1>Main Title</h1>
<h2>Major Section</h2>
<h3>Subsection</h3>
```

---

### Mistake 5: Div Soup (No Semantic HTML)

**Problem**:
```html
<div class="header">Title</div>
<div class="nav">Links</div>
<div class="content">Main stuff</div>
```

**Why it's wrong**: Screen readers can't identify page regions

**Fix**:
```html
<header>Title</header>
<nav>Links</nav>
<main>Main stuff</main>
```

---

## 🤖 AI Prompts for Accessibility Help

Ask chatPCC:

1. **"Help me write alt text for an image of [describe your image and its purpose]"**

2. **"Is this heading hierarchy correct? [paste your HTML with headings]"**

3. **"Explain when to use aria-label with examples"**

4. **"Convert this div-based HTML to semantic HTML for better accessibility: [paste code]"**

5. **"Why is my alt text 'Image of pizza' not good? What should it be?"**

---

## 💡 Pro Tips

1. **Test with a screen reader at least once**:
   - Windows: NVDA (free download) or Narrator (built-in)
   - Mac: VoiceOver (built-in, Cmd+F5)
   - Close your eyes and navigate by ear—experience what blind users experience

2. **Use browser DevTools accessibility inspector**:
   - Right-click → Inspect → Accessibility tab
   - See how screen readers interpret your page

3. **Alt text writing trick**:
   - Read it out loud
   - Does it paint a picture?
   - Is it under 125 characters?
   - Would a blind person understand the image's purpose?

4. **Heading hierarchy trick**:
   - Look at only your headings (hide everything else)
   - Does the outline make sense?
   - Can you understand the page structure from headings alone?

5. **When in doubt, ask**:
   - "Would a blind person understand this content?"
   - If no, add alt text, semantic HTML, or ARIA labels

---

## 🌟 Why This Matters (Motivation)

**Legal**: Many companies MUST comply with accessibility laws (ADA, Section 508) or face lawsuits

**Ethical**: 1 in 4 adults has a disability—your code should serve everyone

**SEO**: Google's search algorithm prioritizes accessible, semantic HTML (better rankings = more traffic)

**Professional**: Employers specifically look for accessibility skills because few developers learn it properly

**Career**: Accessibility specialists earn $75K-$120K because the skill is rare and valuable

**You're learning something that makes you stand out from other junior developers!**

---

**Document Version**: 1.0
**Created**: 2025-11-07
**Day**: 6 - Semantic HTML & Accessibility
