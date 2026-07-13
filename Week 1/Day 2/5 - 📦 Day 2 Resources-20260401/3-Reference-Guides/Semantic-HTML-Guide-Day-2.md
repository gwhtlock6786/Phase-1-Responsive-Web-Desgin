# Semantic HTML Visual Guide - Day 2

**Phase 1 Week 1 Day 2 - Understanding Meaningful HTML Structure**

---

## What Does "Semantic" Mean?

**Semantic** = Meaningful

**Semantic HTML** = Using tags that describe WHAT the content IS, not just how it looks.

**Think of it like this**:
- Non-semantic: "This is text" (doesn't tell us anything about purpose)
- Semantic: "This is a HEADER" (tells us this is the top section)

---

## Why Semantic HTML Matters

### 1. Accessibility (Screen Readers)
Blind users use screen readers that read webpages aloud. Semantic tags help screen readers understand the structure.

**Example**: A screen reader can say "Entering main content" when it hits `<main>`, so the user knows they're in the important part.

### 2. Search Engines (SEO)
Google and other search engines understand semantic tags better, so your site ranks higher in searches.

**Example**: Google knows content in `<article>` is probably blog posts, and content in `<nav>` is navigation.

### 3. Other Developers
When someone else reads your code, semantic tags make it instantly clear what each section does.

**Example**: Seeing `<footer>` tells developers "this is the bottom section" without reading all the content.

### 4. You Look Professional
Using semantic HTML shows employers you write clean, modern code following best practices.

---

## The TikTok Analogy

Think about TikTok's app layout - every part has a purpose:

```
┌─────────────────────────────┐
│  @username [Follow]         │ ← <header> (profile info)
├─────────────────────────────┤
│                             │
│        [VIDEO PLAYS]        │ ← <main> (the main content)
│                             │
├─────────────────────────────┤
│  ❤️ 👁️ 💬 ➡️              │ ← <aside> (interaction buttons)
├─────────────────────────────┤
│  Caption text here...       │ ← <section> (description)
├─────────────────────────────┤
│  🏠 🔍 ➕ 💬 👤           │ ← <footer> (bottom navigation)
└─────────────────────────────┘
```

HTML semantic tags let you label each part with its purpose!

---

## The Restaurant Website Analogy

Imagine a restaurant's website structure:

```
╔═══════════════════════════════════════════╗
║  🍕 MARIA'S PIZZA PALACE 🍕              ║  ← <header>
║  [Home] [Menu] [About] [Contact]          ║  ← <nav>
╠═══════════════════════════════════════════╣
║                                           ║
║  <main>                                   ║
║  ┌─────────────────────────────────────┐ ║
║  │ <section>                           │ ║
║  │   Welcome to Maria's!               │ ║
║  │   Our Story...                      │ ║
║  │ </section>                          │ ║
║  └─────────────────────────────────────┘ ║
║                                           ║
║  ┌─────────────────────────────────────┐ ║
║  │ <section>                           │ ║
║  │   🍕 Our Menu                       │ ║
║  │   - Margherita Pizza: $12           │ ║
║  │   - Pepperoni Pizza: $14            │ ║
║  │ </section>                          │ ║
║  └─────────────────────────────────────┘ ║
║                                           ║
║  ┌─────────────────────────────────────┐ ║
║  │ <aside>                             │ ║
║  │   💡 Did you know?                  │ ║
║  │   We use locally sourced tomatoes!  │ ║
║  │ </aside>                            │ ║
║  └─────────────────────────────────────┘ ║
║  </main>                                  ║
║                                           ║
╠═══════════════════════════════════════════╣
║  📞 Contact: (555) 123-4567               ║  ← <footer>
║  📍 123 Main St, Springfield              ║
╚═══════════════════════════════════════════╝
```

---

## Semantic Elements Reference

### `<header>` - The Top Section

**What it contains**:
- Site name/logo
- Main heading
- Tagline or subtitle
- Top navigation (optional)

**Restaurant example**: The big sign outside that says the restaurant name

**Real code example**:
```html
<header>
  <h1>Joe's Diner</h1>
  <p>Best Breakfast in Town Since 1985</p>
</header>
```

**When to use**: At the top of your page or at the top of an article/section

**How many**: Usually one per page (but you can have multiple if each section has its own header)

---

### `<nav>` - Navigation Menu

**What it contains**:
- Links to other pages on your site
- Main navigation menu
- Site map links

**Restaurant example**: The menu tabs at the top ("Breakfast | Lunch | Dinner")

**Real code example**:
```html
<nav>
  <a href="index.html">Home</a>
  <a href="menu.html">Menu</a>
  <a href="about.html">About Us</a>
  <a href="contact.html">Contact</a>
</nav>
```

**When to use**: For your main site navigation

**How many**: Usually one primary `<nav>`, but you can have secondary navigation menus too

---

### `<main>` - The Main Content

**What it contains**:
- The primary content of your page
- The reason someone came to your page
- Everything that isn't header/footer/navigation

**Restaurant example**: The actual menu with food items - the main reason people came

**Real code example**:
```html
<main>
  <h2>Today's Specials</h2>
  <p>Check out what our chef prepared today!</p>

  <section>
    <h3>Fish Tacos - $12.99</h3>
    <p>Grilled mahi-mahi with cilantro slaw...</p>
  </section>
</main>
```

**When to use**: For your page's main content

**How many**: ONLY ONE per page (this is a rule!)

**Common mistake**: Using multiple `<main>` tags (not allowed)

---

### `<section>` - A Section of Content

**What it contains**:
- A thematic grouping of content
- Related information grouped together
- Usually has its own heading

**Restaurant example**: Menu sections like "Appetizers", "Entrees", "Desserts"

**Real code example**:
```html
<section>
  <h2>Appetizers</h2>
  <p>Start your meal right!</p>
  <ul>
    <li>Nachos - $8.99</li>
    <li>Wings - $10.99</li>
  </ul>
</section>

<section>
  <h2>Entrees</h2>
  <p>Our main dishes:</p>
  <ul>
    <li>Burger - $12.99</li>
    <li>Steak - $24.99</li>
  </ul>
</section>
```

**When to use**: To group related content together

**How many**: As many as you need

---

### `<article>` - Self-Contained Content

**What it contains**:
- Content that makes sense on its own
- Could be pulled out and still be complete
- Blog posts, news articles, reviews

**Restaurant example**: A daily special card that could stand alone

**Real code example**:
```html
<article>
  <h3>Today's Special: Shrimp Scampi</h3>
  <p>Fresh gulf shrimp sautéed in garlic butter...</p>
  <p>Price: $18.99</p>
  <p>Available today only!</p>
</article>
```

**When to use**: For content that's independent and complete

**How many**: As many as you need (each blog post, each review, etc.)

**`<article>` vs `<section>`**:
- Article = independent (blog post, news story)
- Section = part of a whole (chapter in a book)

---

### `<aside>` - Side/Extra Content

**What it contains**:
- Related but not essential content
- Sidebars
- Pull quotes
- Extra information

**Restaurant example**: A "Fun Facts" box or "Chef's Tips" sidebar

**Real code example**:
```html
<aside>
  <h4>Did You Know?</h4>
  <p>All our vegetables are organic and locally sourced from farms within 50 miles!</p>
</aside>
```

**When to use**: For supplementary content

**How many**: As many as needed

---

### `<footer>` - The Bottom Section

**What it contains**:
- Contact information
- Copyright notice
- Social media links
- Bottom navigation

**Restaurant example**: The fine print at the bottom of a menu (hours, location, phone)

**Real code example**:
```html
<footer>
  <p>Contact us: (555) 123-4567</p>
  <p>Located at 123 Main Street, Springfield, IL</p>
  <p>&copy; 2025 Maria's Pizza. All rights reserved.</p>
</footer>
```

**When to use**: At the bottom of your page

**How many**: Usually one per page

---

## Complete Page Structure Diagram

Here's how all semantic elements fit together:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Info ABOUT the page -->
  <meta charset="UTF-8">
  <title>Restaurant Name</title>
</head>
<body>

  <!-- TOP OF PAGE -->
  <header>
    <h1>Restaurant Name</h1>
    <p>Tagline goes here</p>
  </header>

  <!-- NAVIGATION -->
  <nav>
    <a href="home.html">Home</a>
    <a href="menu.html">Menu</a>
  </nav>

  <!-- MAIN CONTENT (ONLY ONE!) -->
  <main>

    <!-- Section 1 -->
    <section>
      <h2>About Us</h2>
      <p>Our story...</p>
    </section>

    <!-- Section 2 -->
    <section>
      <h2>Our Menu</h2>

      <!-- Self-contained item -->
      <article>
        <h3>Today's Special</h3>
        <p>Details...</p>
      </article>
    </section>

    <!-- Side content -->
    <aside>
      <h3>Fun Fact</h3>
      <p>Extra info...</p>
    </aside>

  </main>

  <!-- BOTTOM OF PAGE -->
  <footer>
    <p>Contact info</p>
  </footer>

</body>
</html>
```

---

## "Which Tag When?" Decision Tree

**START HERE**: What kind of content is this?

**Is it the page title and intro?**
└─→ Use `<header>`

**Is it navigation links?**
└─→ Use `<nav>`

**Is it the main content of the page?**
└─→ Use `<main>` (and put everything else inside it)

**Is it a section of related content?**
├─→ Can it stand alone independently? → Use `<article>`
└─→ Is it part of the whole page? → Use `<section>`

**Is it extra/side information?**
└─→ Use `<aside>`

**Is it contact/copyright/bottom info?**
└─→ Use `<footer>`

**Not sure?**
└─→ Ask chatPCC: "Should I use section or article for [describe content]?"

---

## Common Mistakes to Avoid

### ❌ Mistake #1: Using `<div>` for Everything

**Bad (non-semantic)**:
```html
<div class="header">
  <h1>Restaurant Name</h1>
</div>
```

**Good (semantic)**:
```html
<header>
  <h1>Restaurant Name</h1>
</header>
```

**Why it matters**: Screen readers can't tell what a `<div>` is for, but they understand `<header>`.

---

### ❌ Mistake #2: Multiple `<main>` Tags

**Bad**:
```html
<main>
  <h2>Section 1</h2>
</main>
<main>
  <h2>Section 2</h2>
</main>
```

**Good**:
```html
<main>
  <section>
    <h2>Section 1</h2>
  </section>
  <section>
    <h2>Section 2</h2>
  </section>
</main>
```

**Why it matters**: Only one `<main>` is allowed per page (HTML rule).

---

### ❌ Mistake #3: Putting `<nav>` Outside Structure

**Bad**:
```html
<body>
  <a href="home.html">Home</a>
  <a href="menu.html">Menu</a>
</body>
```

**Good**:
```html
<body>
  <nav>
    <a href="home.html">Home</a>
    <a href="menu.html">Menu</a>
  </nav>
</body>
```

**Why it matters**: Wrapping links in `<nav>` tells browsers and screen readers "this is navigation."

---

### ❌ Mistake #4: Using `<article>` Like `<section>`

**Bad** (should be `<section>`):
```html
<article>
  <h2>Menu</h2>
  <p>All our dishes...</p>
</article>
```

**Good**:
```html
<section>
  <h2>Menu</h2>
  <p>All our dishes...</p>

  <article>
    <h3>Fish Tacos Special</h3>
    <p>Today only...</p>
  </article>
</section>
```

**Why it matters**: Articles should be independent content; sections are parts of a larger whole.

---

## Practice Exercise

**Task**: Label each section with the correct semantic tag

```
1. ________
   Restaurant Name
   Best Food in Town

2. ________
   [Home] [Menu] [About]

3. ________
   (Main content starts)

   4. ________
      About Our Restaurant
      We've been serving...

   5. ________
      Today's Special: Lasagna
      Fresh made daily...

   6. ________
      Fun Fact: We use local ingredients!

7. ________
   Contact: (555) 123-4567
   © 2025 Restaurant Name
```

**Answers**:
1. `<header>`
2. `<nav>`
3. `<main>`
4. `<section>`
5. `<article>`
6. `<aside>`
7. `<footer>`

---

## Real-World Example: Complete Bio Page

Here's a fully semantic personal bio page structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Maria Rodriguez - Web Developer</title>
</head>
<body>

  <header>
    <h1>Maria Rodriguez</h1>
    <p>Aspiring Full-Stack Developer</p>
  </header>

  <nav>
    <a href="#about">About</a>
    <a href="#experience">Experience</a>
    <a href="#goals">Goals</a>
  </nav>

  <main>

    <section id="about">
      <h2>About Me</h2>
      <p>Hi! I'm Maria, a student at Persevere learning web development...</p>
    </section>

    <section id="experience">
      <h2>My Background</h2>
      <p>I have 5 years of experience in:</p>
      <ul>
        <li>Customer service</li>
        <li>Restaurant management</li>
        <li>Team leadership</li>
      </ul>
    </section>

    <section id="goals">
      <h2>My Goals</h2>
      <ol>
        <li>Master HTML and CSS</li>
        <li>Learn JavaScript</li>
        <li>Build my portfolio</li>
        <li>Get a web developer job</li>
      </ol>
    </section>

    <aside>
      <h3>Fun Fact</h3>
      <p>I learned to code while working full-time at a restaurant!</p>
    </aside>

  </main>

  <footer>
    <p>Email: maria@example.com</p>
    <p>Phone: (555) 123-4567</p>
  </footer>

</body>
</html>
```

---

## Checklist: Is Your HTML Semantic?

Use this checklist to verify you're using semantic HTML correctly:

- [ ] Page has one `<header>` at the top
- [ ] Navigation links are inside `<nav>`
- [ ] Page has exactly ONE `<main>` element
- [ ] Related content is grouped in `<section>` tags
- [ ] Independent content uses `<article>` tags
- [ ] Extra info is in `<aside>`
- [ ] Page has one `<footer>` at the bottom
- [ ] Didn't use `<div>` when a semantic tag would work
- [ ] All semantic tags have appropriate headings (h2, h3)

---

## Need Help?

**Ask chatPCC**:
- "Should I use section or article for [describe your content]?"
- "Is my HTML structure semantic? [paste your code]"
- "What semantic tag should I use for [describe purpose]?"

**Check this guide**: Keep it open while coding!

**Ask your instructor**: We're here to help you understand!

---

**Remember**: Semantic HTML makes your code:
- ✅ More accessible (helps blind users)
- ✅ Better for SEO (ranks higher in Google)
- ✅ Easier to read (other developers understand it)
- ✅ More professional (shows you know best practices)

---

**Version**: 1.0
**Created**: 2025-11-06
**Phase 1 Week 1 Day 2 Materials**
