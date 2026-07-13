# Semantic HTML Reference - Day 6

**Quick Reference Guide for Day 6: Semantic HTML Deep Dive**

Print this guide and keep it at your desk for easy reference!

---

## 🎯 What is Semantic HTML?

Semantic HTML uses meaningful tags that describe what content IS, not just how it looks.

**Generic HTML** (div soup):
```html
<div class="header">Restaurant Name</div>
<div class="nav">Menu links</div>
```

**Semantic HTML** (meaningful):
```html
<header>Restaurant Name</header>
<nav>Menu links</nav>
```

**Why it matters**: Screen readers, search engines, and other developers understand semantic HTML better!

---

## 📋 All Semantic Elements Reference

### `<header>` - Page or Section Top

**Purpose**: Top branding area of page or section (like a restaurant sign)

**Syntax**:
```html
<header>
  <h1>Joe's Pizza Restaurant</h1>
  <p>Family owned since 1985</p>
</header>
```

**When to Use**:
- Top of entire page (site branding, logo, tagline)
- Top of an article or section (section title)

**Restaurant Example**:
> The big illuminated sign at the entrance showing the restaurant name

**Common Mistakes**:
- ❌ Putting `<header>` inside `<main>` (should be siblings)
- ❌ Only one header per page (you can have multiple - one per section)
- ✅ Header at top of page, sections can have their own headers

---

### `<nav>` - Navigation Menu

**Purpose**: Collection of navigation links (like a menu table of contents)

**Syntax**:
```html
<nav aria-label="Main navigation">
  <ul>
    <li><a href="index.html">Home</a></li>
    <li><a href="menu.html">Menu</a></li>
    <li><a href="about.html">About</a></li>
  </ul>
</nav>
```

**When to Use**:
- Main site navigation (header)
- Secondary navigation (footer)
- In-page navigation (table of contents)

**Restaurant Example**:
> The menu category tabs: "Appetizers | Entrees | Desserts | Drinks"

**Common Mistakes**:
- ❌ Using `<nav>` for every link (only major navigation areas)
- ❌ Forgetting `aria-label` when you have multiple nav elements
- ✅ Use `<ul>` and `<li>` inside nav for proper structure

---

### `<main>` - Primary Content

**Purpose**: The main content of the page - ONLY ONE per page! (like the main dining area)

**Syntax**:
```html
<main>
  <!-- All your primary content goes here -->
  <article>...</article>
  <section>...</section>
</main>
```

**When to Use**:
- Wraps the primary content (excludes header, nav, footer)
- **ONLY ONE `<main>` per HTML page**

**Restaurant Example**:
> The main dining room where customers eat (not the entrance, not the kitchen, not the restrooms)

**Common Mistakes**:
- ❌ Multiple `<main>` elements on one page
- ❌ Putting header/nav/footer inside `<main>`
- ✅ ONE main per page, wraps primary content only

---

### `<article>` - Self-Contained Content

**Purpose**: Content that could stand alone (like a complete menu item with description)

**Syntax**:
```html
<article>
  <h2>Our Pizza Story</h2>
  <p>Joe's Pizza started in Brooklyn in 1985...</p>
  <p>Today we serve 500 customers daily...</p>
</article>
```

**When to Use**:
- Blog posts
- News articles
- Product descriptions
- Complete stories that make sense alone

**Test**: *"Could this content be published by itself and make sense?"* → Yes = `<article>`

**Restaurant Example**:
> A complete menu item: "Margherita Pizza - Fresh mozzarella, basil, tomato sauce on thin crust - $14"

**Common Mistakes**:
- ❌ Using `<article>` for every paragraph
- ❌ Confusing with `<section>` (see comparison below)
- ✅ Article = standalone piece, section = thematic grouping

---

### `<section>` - Thematic Grouping

**Purpose**: A thematic grouping of content within a larger context (like a menu section)

**Syntax**:
```html
<section>
  <h2>Our Values</h2>
  <h3>Quality Ingredients</h3>
  <p>We source locally...</p>
  <h3>Community First</h3>
  <p>We donate 5%...</p>
</section>
```

**When to Use**:
- Chapters within an article
- Grouped related content
- Distinct themes or topics

**Test**: *"Is this a thematic part of something bigger?"* → Yes = `<section>`

**Restaurant Example**:
> Menu sections: "Appetizers", "Entrees", "Desserts" - each groups related dishes

**Common Mistakes**:
- ❌ Using `<section>` instead of `<div>` for styling only
- ❌ Sections without headings (every section should have h2-h6)
- ✅ Section = thematic grouping with a clear heading

---

### `<aside>` - Related Sidebar Content

**Purpose**: Content related to but separate from main content (like a specials board)

**Syntax**:
```html
<aside>
  <h3>Did You Know?</h3>
  <p>We've served over 1 million pizzas!</p>
</aside>
```

**When to Use**:
- Sidebar information
- Related facts or tips
- Tangential content
- Call-out boxes

**Restaurant Example**:
> The chalkboard on the wall showing "Today's Specials!" - related to the menu but not part of it

**Common Mistakes**:
- ❌ Using `<aside>` for unrelated content (must be related!)
- ❌ Multiple asides with same content (consolidate)
- ✅ Aside = related but could be removed without losing main content

---

### `<footer>` - Bottom Meta Info

**Purpose**: Bottom section with meta information (like restaurant address at menu bottom)

**Syntax**:
```html
<footer>
  <p>&copy; 2025 Joe's Pizza</p>
  <p>123 Main St, Brooklyn, NY 10001</p>
  <p>Phone: (555) 123-4567</p>
</footer>
```

**When to Use**:
- Page footer (copyright, contact, legal)
- Article footer (author info, published date)
- Section footer (section meta info)

**Restaurant Example**:
> The fine print at the bottom of the menu: restaurant address, phone, hours, disclaimer

**Common Mistakes**:
- ❌ Only one footer per page (you can have multiple - one per section)
- ❌ Putting critical navigation in footer only (duplicate in header nav)
- ✅ Footer = supplementary info, not primary navigation

---

## 🆚 Article vs Section (The Big Confusion!)

This trips up EVERYONE. Here's the test:

### Decision Tree:

**Question 1**: Could this content be published alone and make sense?
- **YES** → Use `<article>`
- **NO** → Continue to Question 2

**Question 2**: Is this a thematic grouping of related content?
- **YES** → Use `<section>`
- **NO** → Use `<div>` (generic container)

### Examples:

```html
<!-- ARTICLE: Complete blog post that stands alone -->
<article>
  <h2>How to Make Perfect Pizza Dough</h2>
  <p>Pizza dough requires three ingredients...</p>

  <!-- SECTION: Thematic part of the article -->
  <section>
    <h3>Ingredients</h3>
    <ul><li>Flour</li><li>Water</li><li>Yeast</li></ul>
  </section>

  <section>
    <h3>Instructions</h3>
    <ol><li>Mix flour and water...</li></ol>
  </section>
</article>
```

**Restaurant Analogy**:
- **Article** = The entire menu item description (name, ingredients, price, photo)
- **Section** = Parts of the menu (Appetizers section, Entrees section, Desserts section)

---

## ✅ When to Use What (Quick Reference Table)

| Element | Use When | Restaurant Analogy | How Many? |
|---------|----------|-------------------|-----------|
| `<header>` | Top branding/title | Restaurant sign | Multiple OK |
| `<nav>` | Navigation links | Menu categories | Multiple OK |
| `<main>` | Primary page content | Main dining area | **ONE only** |
| `<article>` | Standalone content | Complete menu item | Multiple OK |
| `<section>` | Thematic grouping | Menu section (Appetizers) | Multiple OK |
| `<aside>` | Related sidebar | Specials board | Multiple OK |
| `<footer>` | Bottom meta info | Menu fine print | Multiple OK |

---

## ❌ Common Mistakes Cheat Sheet

### Mistake 1: Using Divs for Everything

**Wrong**:
```html
<div class="header">Joe's Pizza</div>
<div class="nav">Menu links</div>
<div class="content">Main stuff</div>
```

**Right**:
```html
<header>Joe's Pizza</header>
<nav>Menu links</nav>
<main>Main stuff</main>
```

**Why**: Semantic elements describe content meaning, divs are generic

---

### Mistake 2: Multiple `<main>` Elements

**Wrong**:
```html
<main>
  <article>Story 1</article>
</main>
<main>
  <article>Story 2</article>
</main>
```

**Right**:
```html
<main>
  <article>Story 1</article>
  <article>Story 2</article>
</main>
```

**Why**: Only ONE main per page - it represents the primary content area

---

### Mistake 3: Header/Footer Inside Main

**Wrong**:
```html
<main>
  <header>Site Title</header>
  <article>Content</article>
  <footer>Copyright</footer>
</main>
```

**Right**:
```html
<header>Site Title</header>
<nav>Navigation</nav>
<main>
  <article>Content</article>
</main>
<footer>Copyright</footer>
```

**Why**: Header, nav, main, and footer are siblings (same level)

---

### Mistake 4: Section Without Heading

**Wrong**:
```html
<section>
  <p>Some content without a heading</p>
</section>
```

**Right**:
```html
<section>
  <h2>Section Title</h2>
  <p>Some content with proper heading</p>
</section>
```

**Why**: Every section should have a heading (h2-h6) to describe its theme

---

### Mistake 5: Using Article for Every Paragraph

**Wrong**:
```html
<article>
  <p>First paragraph</p>
</article>
<article>
  <p>Second paragraph</p>
</article>
```

**Right**:
```html
<article>
  <h2>Complete Story</h2>
  <p>First paragraph of story...</p>
  <p>Second paragraph of story...</p>
</article>
```

**Why**: Article = complete standalone piece, not individual paragraphs

---

## 🏗️ Complete Page Structure Template

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Restaurant Website</title>
</head>
<body>
  <!-- Header: Branding at top -->
  <header>
    <h1>Joe's Pizza Restaurant</h1>
    <p>Family owned since 1985</p>
  </header>

  <!-- Navigation: Main site links -->
  <nav aria-label="Main navigation">
    <ul>
      <li><a href="index.html">Home</a></li>
      <li><a href="menu.html">Menu</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
  </nav>

  <!-- Main: Primary page content (ONLY ONE!) -->
  <main>
    <!-- Article: Complete story -->
    <article>
      <h2>Our Pizza Story</h2>
      <p>Joe's Pizza started in Brooklyn...</p>

      <!-- Section: Part of the article -->
      <section>
        <h3>The Early Years</h3>
        <p>In 1985, Joe opened a small kitchen...</p>
      </section>

      <section>
        <h3>Growing the Business</h3>
        <p>By 1990, three locations...</p>
      </section>
    </article>

    <!-- Aside: Related sidebar -->
    <aside>
      <h3>Did You Know?</h3>
      <p>We've served 1 million pizzas!</p>
    </aside>
  </main>

  <!-- Footer: Bottom meta info -->
  <footer>
    <p>&copy; 2025 Joe's Pizza</p>
    <p>123 Main St, Brooklyn, NY | (555) 123-4567</p>
  </footer>
</body>
</html>
```

---

## 💡 Pro Tips

1. **Start with structure before content**:
   - Outline your page with semantic elements first
   - Then fill in actual content

2. **Use browser DevTools to inspect**:
   - Right-click → Inspect Element
   - See how semantic elements create document outline

3. **Test with a screen reader**:
   - Turn on NVDA (Windows) or VoiceOver (Mac)
   - Navigate your page - hear how semantic HTML announces sections

4. **When in doubt, use the test**:
   - Article = "Could stand alone?"
   - Section = "Thematic grouping?"
   - If neither: use `<div>` (it's okay!)

5. **Don't overthink it**:
   - Semantic HTML is about improving accessibility and SEO
   - "Good enough" semantic structure is better than perfect div soup

---

## 🤖 AI Prompts for Help

Ask chatPCC these questions if you're stuck:

1. **"Explain the difference between article and section using a restaurant menu analogy"**

2. **"Show me a semantic HTML structure for an about page with a story, values section, and fun fact sidebar"**

3. **"Why is this semantic HTML wrong? [paste your code]"**

4. **"What semantic element should I use for [describe your content]?"**

5. **"Convert this div-based HTML to semantic HTML5: [paste code]"**

---

**Print this guide and keep it handy! You'll reference it constantly today.**

---

**Document Version**: 1.0
**Created**: 2025-11-07
**Day**: 6 - Semantic HTML Deep Dive
