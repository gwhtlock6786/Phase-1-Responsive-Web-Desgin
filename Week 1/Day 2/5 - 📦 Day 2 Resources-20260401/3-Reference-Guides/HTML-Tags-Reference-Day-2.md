# HTML Tags Quick Reference - Day 2

**Phase 1 Week 1 Day 2 - Your First HTML Tags**

This is your cheat sheet! Keep this handy while coding. You don't need to memorize - professional developers look up tags all the time.

---

## Document Structure Tags

### `<!DOCTYPE html>`
**What it does**: Tells the browser "this is an HTML5 document"
**Required**: Yes - must be the VERY FIRST line
**Example**:
```html
<!DOCTYPE html>
```
**When to use**: Every single HTML file starts with this
**Common mistake**: Forgetting this or putting it anywhere except the first line

---

### `<html>` and `</html>`
**What it does**: Container for your entire webpage
**Required**: Yes - wraps everything except DOCTYPE
**Example**:
```html
<html lang="en">
  <!-- Everything else goes here -->
</html>
```
**When to use**: Around everything in your document
**Service example**: Like the front and back cover of a restaurant menu - everything is between them
**Common mistake**: Forgetting the closing `</html>` tag at the very end

---

### `<head>` and `</head>`
**What it does**: Holds information ABOUT your webpage (not visible on page)
**Required**: Yes
**Example**:
```html
<head>
  <meta charset="UTF-8">
  <title>Maria's Pizza Restaurant</title>
</head>
```
**When to use**: For title, character settings, and later CSS/JavaScript links
**Service example**: Like the back of a business card - has info about the business but isn't the main content
**Common mistake**: Putting visible content (like headings) in the head instead of body

---

### `<body>` and `</body>`
**What it does**: Everything visitors SEE on your webpage goes here
**Required**: Yes
**Example**:
```html
<body>
  <h1>Welcome to Joe's Diner</h1>
  <p>Best burgers in town!</p>
</body>
```
**When to use**: All your text, images, headings, lists - everything visible
**Service example**: Like the main menu board at a restaurant - what customers actually look at
**Common mistake**: Forgetting to close the `</body>` tag before `</html>`

---

## Semantic Structure Tags (The Organization Tags)

### `<header>` and `</header>`
**What it does**: The top section of your page - like a letterhead
**Example**:
```html
<header>
  <h1>Maria's Taco Shop</h1>
  <p>Authentic Mexican Food Since 2010</p>
</header>
```
**When to use**: For your site name, logo area, main navigation
**Service example**: Like the sign at the front of a restaurant - tells you what place this is
**Common mistake**: Confusing with `<head>` (which is different!)

---

### `<main>` and `</main>`
**What it does**: The main content area - the most important stuff on your page
**Example**:
```html
<main>
  <h2>Our Story</h2>
  <p>We've been serving the community for 10 years...</p>
</main>
```
**When to use**: For your primary content (only ONE `<main>` per page!)
**Service example**: Like the actual food section of a menu - the main reason people came
**Common mistake**: Using more than one `<main>` tag (only one allowed)

---

### `<section>` and `</section>`
**What it does**: A section of related content
**Example**:
```html
<section>
  <h2>Appetizers</h2>
  <p>Start your meal with these tasty options</p>
</section>
```
**When to use**: To group related content together
**Service example**: Like the "Appetizers" or "Desserts" sections on a menu board
**Common mistake**: Not using sections when you should (makes content less organized)

---

### `<article>` and `</article>`
**What it does**: Self-contained content that could stand alone
**Example**:
```html
<article>
  <h3>Today's Special: Fish Tacos</h3>
  <p>Fresh grilled mahi-mahi with cilantro lime slaw...</p>
</article>
```
**When to use**: For blog posts, news articles, reviews, daily specials
**Service example**: Like a daily special card that could be removed and still make sense on its own
**Common mistake**: Using when `<section>` would be better (article = independent, section = part of whole)

---

### `<footer>` and `</footer>`
**What it does**: The bottom section of your page
**Example**:
```html
<footer>
  <p>Contact us: (555) 123-4567</p>
  <p>Located at 123 Main St</p>
</footer>
```
**When to use**: For contact info, copyright, social media links
**Service example**: Like the bottom of a business card with phone number and address
**Common mistake**: Putting important main content in footer instead of main

---

### `<nav>` and `</nav>`
**What it does**: Navigation menu with links to other pages
**Example**:
```html
<nav>
  <a href="index.html">Home</a>
  <a href="menu.html">Menu</a>
  <a href="about.html">About</a>
</nav>
```
**When to use**: For your main navigation menu
**Service example**: Like the section tabs on a menu ("Breakfast | Lunch | Dinner")
**Common mistake**: Not using `<nav>` for navigation links (less accessible)

---

### `<aside>` and `</aside>`
**What it does**: Side content, extra info, sidebars
**Example**:
```html
<aside>
  <h3>Did You Know?</h3>
  <p>We use locally sourced ingredients!</p>
</aside>
```
**When to use**: For related but not essential content
**Service example**: Like a "Fun Facts" sidebar on a restaurant menu
**Common mistake**: Using for important content (use `<section>` instead)

---

## Content Tags (The Text Tags)

### `<h1>` through `<h6>`
**What it does**: Headings (h1 is biggest, h6 is smallest)
**Example**:
```html
<h1>Restaurant Name</h1>
<h2>Menu Sections</h2>
<h3>Individual Items</h3>
```
**When to use**: For titles and section headers
**Service example**:
- `<h1>` = Restaurant name on big outdoor sign
- `<h2>` = Menu section headers ("Appetizers", "Entrees")
- `<h3>` = Subsections or daily specials
**Common mistake**: Using `<h1>` multiple times (only one per page, like only one restaurant name)

---

### `<p>` and `</p>`
**What it does**: Paragraph of text
**Example**:
```html
<p>Welcome to our family restaurant. We serve breakfast, lunch, and dinner daily.</p>
```
**When to use**: For any regular paragraph text
**Service example**: Like the description of a dish on a menu
**Common mistake**: Not using `<p>` tags for paragraphs (just typing text loose in body)

---

### `<strong>` and `</strong>`
**What it does**: Makes text bold AND tells screen readers it's important
**Example**:
```html
<p>Try our <strong>award-winning</strong> burger!</p>
```
**When to use**: For emphasis on important words
**Service example**: Like bold text on a menu to highlight "CHEF'S SPECIAL"
**Common mistake**: Using `<b>` instead (strong is better for accessibility)

---

### `<em>` and `</em>`
**What it does**: Makes text italic AND emphasizes it for screen readers
**Example**:
```html
<p>This dish is <em>extremely</em> spicy!</p>
```
**When to use**: For emphasis or stress on words
**Service example**: Like italicized warnings on a menu ("contains nuts")
**Common mistake**: Using `<i>` instead (em is better for accessibility)

---

## List Tags

### `<ul>` and `</ul>` (Unordered List - Bullets)
**What it does**: Creates a bulleted list
**Example**:
```html
<ul>
  <li>Coffee</li>
  <li>Tea</li>
  <li>Juice</li>
</ul>
```
**When to use**: When order doesn't matter
**Service example**: Like a list of beverages on a menu (no particular order)
**Common mistake**: Forgetting the `<li>` tags inside (you need both ul AND li)

---

### `<ol>` and `</ol>` (Ordered List - Numbers)
**What it does**: Creates a numbered list
**Example**:
```html
<ol>
  <li>Place your order</li>
  <li>Pay at the counter</li>
  <li>Pick up when your number is called</li>
</ol>
```
**When to use**: When order matters (steps, rankings, instructions)
**Service example**: Like ordering instructions at a fast-food counter
**Common mistake**: Using `<ul>` when order matters (use `<ol>` for steps)

---

### `<li>` and `</li>` (List Item)
**What it does**: Individual item in a list
**Example**:
```html
<ul>
  <li>First item</li>
  <li>Second item</li>
</ul>
```
**When to use**: Every item in a `<ul>` or `<ol>` needs `<li>` tags
**Service example**: Each menu item in a category
**Common mistake**: Putting `<li>` OUTSIDE of `<ul>` or `<ol>` (won't work)

---

## Link and Image Tags

### `<a>` and `</a>` (Anchor - Link)
**What it does**: Creates a clickable link
**Example**:
```html
<a href="menu.html">View Our Menu</a>
<a href="https://www.google.com">Visit Google</a>
```
**Attributes**:
- `href` = where the link goes (required)
**When to use**: For navigation, external links
**Service example**: Like a "See full menu inside" sign with an arrow
**Common mistake**: Forgetting the `href` attribute (link won't work)

---

### `<img>` (Image)
**What it does**: Displays an image
**Example**:
```html
<img src="burger.jpg" alt="Delicious cheeseburger with fries">
```
**Attributes**:
- `src` = image file name (required)
- `alt` = description for screen readers and if image doesn't load (required)
**When to use**: For photos, logos, graphics
**Service example**: Like photos of dishes on a menu
**Common mistakes**:
- Forgetting `alt` text (bad for accessibility)
- Wrong file path (image won't show)
- Image file not in same folder as HTML

**Note**: `<img>` is self-closing - no `</img>` needed!

---

## Container Tags

### `<div>` and `</div>`
**What it does**: Generic container with no semantic meaning
**Example**:
```html
<div>
  <h2>Special Section</h2>
  <p>Some content here</p>
</div>
```
**When to use**: When no semantic tag fits (like section, article, etc.)
**Service example**: Like a generic box to group things
**Common mistake**: Using `<div>` for EVERYTHING (use semantic tags when possible)

---

### `<span>` and `</span>`
**What it does**: Inline container for small bits of text
**Example**:
```html
<p>Our burgers cost <span>$12.99</span> each</p>
```
**When to use**: To style or mark just part of text
**Service example**: Like highlighting just the price on a menu
**Common mistake**: Using `<span>` when `<strong>` or `<em>` would be better

---

## Special Tags

### `<br>` (Line Break)
**What it does**: Forces a line break (like pressing Enter)
**Example**:
```html
<p>123 Main Street<br>
Springfield, IL 62701</p>
```
**When to use**: For addresses, poems, when you need line breaks in a paragraph
**Service example**: Like writing an address on multiple lines
**Common mistake**: Using `<br><br><br>` for spacing (use CSS instead)

**Note**: `<br>` is self-closing - no `</br>` needed!

---

### `<hr>` (Horizontal Rule)
**What it does**: Creates a horizontal line separator
**Example**:
```html
<p>End of appetizers section</p>
<hr>
<p>Start of entrees section</p>
```
**When to use**: To separate sections visually
**Service example**: Like a line dividing menu sections

**Note**: `<hr>` is self-closing - no `</hr>` needed!

---

## Tag Naming Rules

**All HTML tags must**:
1. Be lowercase (`<header>` not `<HEADER>`)
2. Have both opening and closing tags (except self-closing ones)
3. Be spelled correctly (browser won't fix typos)
4. Be properly nested (close in reverse order of opening)

**Good nesting**:
```html
<section>
  <h2>Title</h2>
  <p>Text here</p>
</section>
```

**Bad nesting**:
```html
<section><h2>Title</section></h2>  <!-- WRONG ORDER -->
```

---

## Decision Tree: Which Tag Should I Use?

**Is this the top of the page?** → `<header>`

**Is this the main content?** → `<main>`

**Is this a section of related content?** → `<section>`

**Is this the bottom info?** → `<footer>`

**Is this navigation links?** → `<nav>`

**Is this a heading?** → `<h1>` through `<h6>`

**Is this a paragraph?** → `<p>`

**Is this a list?** → `<ul>` or `<ol>` with `<li>` items

**Is this a link?** → `<a href="...">`

**Is this an image?** → `<img src="..." alt="...">`

**Not sure?** → Ask chatPCC or check this guide!

---

## Print This Out!

Keep this reference next to your computer while coding. You'll use it constantly during Week 1.

---

**Version**: 1.0
**Created**: 2025-11-06
**Phase 1 Week 1 Day 2 Materials**
