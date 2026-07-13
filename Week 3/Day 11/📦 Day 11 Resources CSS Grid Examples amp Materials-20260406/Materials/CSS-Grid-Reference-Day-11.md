# CSS Grid Properties Quick Reference

**Day 11 - Phase 1 Week 3**
**Topic**: CSS Grid Layouts
**Version**: 1.0 | **Tier**: 2 (Offline-Compatible)

---

## 🎯 CSS Grid Cheatsheet

Quick reference for all essential CSS Grid properties you'll use on Day 11 and beyond.

---

## Grid Container Properties

These properties go on the **parent element** (the container):

### 1. `display: grid`

**Syntax**:
```css
.container {
  display: grid;
}
```

**Purpose**: Activates CSS Grid layout on the container. All direct children become grid items.

**Example**:
```html
<div class="gallery">  <!-- Container -->
  <div>Item 1</div>    <!-- Grid item -->
  <div>Item 2</div>    <!-- Grid item -->
</div>
```
```css
.gallery {
  display: grid;  /* Turns on grid */
}
```

**When to Use**: First step for ANY grid layout.

**Common Mistakes**:
- ❌ Forgetting this property (nothing works without it!)
- ❌ Putting it on grid items instead of container
- ✅ Always add `display: grid` FIRST

**Restaurant Example**: Think of `display: grid` like deciding "We're setting up tables in a grid pattern for the banquet." It's the decision to use grid layout.

---

### 2. `grid-template-columns`

**Syntax**:
```css
.container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;  /* 3 equal columns */
}
```

**Purpose**: Defines the number and width of columns in your grid.

**Example**:
```css
/* 3 equal columns */
.gallery {
  grid-template-columns: 1fr 1fr 1fr;
}

/* 4 equal columns */
.gallery {
  grid-template-columns: 1fr 1fr 1fr 1fr;
}

/* First column twice as wide */
.gallery {
  grid-template-columns: 2fr 1fr 1fr;
}

/* Fixed width first column, flexible rest */
.gallery {
  grid-template-columns: 200px 1fr 1fr;
}
```

**When to Use**: When you need to control how many columns and their widths.

**Common Mistakes**:
- ❌ `grid-template-colums` (typo - missing 'n')
- ❌ Using this on grid items instead of container
- ✅ Always on the container, spelled correctly

**Restaurant Example**: "Menu board has 3 columns: Burgers, Sides, Drinks." That's `grid-template-columns: 1fr 1fr 1fr`.

---

### 3. `grid-template-rows`

**Syntax**:
```css
.container {
  display: grid;
  grid-template-rows: 100px 200px 100px;  /* 3 rows with specific heights */
}
```

**Purpose**: Defines the number and height of rows in your grid.

**Example**:
```css
/* 3 rows with equal height */
.gallery {
  grid-template-rows: 1fr 1fr 1fr;
}

/* Auto-sized rows (default - usually don't need to set) */
.gallery {
  grid-template-rows: auto;
}
```

**When to Use**: When you need specific row heights. Usually auto is fine.

**Common Mistakes**:
- ❌ Setting rows when you don't need to (auto works!)
- ✅ Let rows auto-size unless you have specific height needs

**Restaurant Example**: "Menu sections have different heights - appetizers small, entrees big, desserts small." That's custom row heights.

---

### 4. `gap` (or `grid-gap`)

**Syntax**:
```css
.container {
  display: grid;
  gap: 1rem;  /* Space between all items */
}

/* Or specify row and column gaps separately */
.container {
  gap: 2rem 1rem;  /* 2rem rows, 1rem columns */
}
```

**Purpose**: Adds space BETWEEN grid items. Cleaner than using margins.

**Example**:
```css
/* Tight spacing */
.gallery {
  gap: 0.5rem;
}

/* Normal spacing */
.gallery {
  gap: 1rem;
}

/* Loose spacing */
.gallery {
  gap: 2rem;
}

/* Different row vs column spacing */
.gallery {
  gap: 2rem 1.5rem;  /* rows columns */
}
```

**When to Use**: Always! Gap makes spacing between grid items easy.

**Common Mistakes**:
- ❌ Using `grid-gap` (old syntax - still works but outdated)
- ❌ Using margins on grid items instead of gap
- ✅ Use `gap` property on container

**Restaurant Example**: "Space between tables so servers can walk through." That's gap - the walkway between grid items.

---

### 5. `grid-template-areas`

**Syntax**:
```css
.container {
  display: grid;
  grid-template-areas:
    "header header header"
    "sidebar main main"
    "footer footer footer";
}
```

**Purpose**: Creates named grid regions for semantic layout.

**Example**:
```css
.page-layout {
  display: grid;
  grid-template-columns: 200px 1fr 1fr;
  grid-template-rows: 100px 1fr 50px;
  grid-template-areas:
    "header  header  header"   /* Row 1 */
    "sidebar content content"  /* Row 2 */
    "footer  footer  footer";  /* Row 3 */
}

/* Then assign items to areas */
header { grid-area: header; }
aside { grid-area: sidebar; }
main { grid-area: content; }
footer { grid-area: footer; }
```

**When to Use**: Complex layouts with named regions (header, sidebar, main, footer).

**Common Mistakes**:
- ❌ Forgetting quotes around area names
- ❌ Mismatched columns in area definitions
- ✅ Each row must have same number of area names

**Restaurant Example**: "Menu board has sections: HEADER (restaurant name), FOOD (3 columns), FOOTER (hours)." Named regions make this clear.

---

### 6. `justify-items`

**Syntax**:
```css
.container {
  display: grid;
  justify-items: start | end | center | stretch;
}
```

**Purpose**: Aligns ALL grid items horizontally within their cells.

**Example**:
```css
/* Items align to left of cells */
.gallery {
  justify-items: start;
}

/* Items align to right of cells */
.gallery {
  justify-items: end;
}

/* Items centered in cells */
.gallery {
  justify-items: center;
}

/* Items stretch to fill cell width (default) */
.gallery {
  justify-items: stretch;
}
```

**When to Use**: When you want all items aligned the same way horizontally.

**Common Mistakes**:
- ❌ Confusing `justify-items` (container) with `justify-self` (item)
- ✅ Use `justify-items` on container to affect ALL items

**Restaurant Example**: "All menu items aligned to left side of their columns" = `justify-items: start`.

---

### 7. `align-items`

**Syntax**:
```css
.container {
  display: grid;
  align-items: start | end | center | stretch;
}
```

**Purpose**: Aligns ALL grid items vertically within their cells.

**Example**:
```css
/* Items align to top of cells */
.gallery {
  align-items: start;
}

/* Items align to bottom of cells */
.gallery {
  align-items: end;
}

/* Items centered vertically in cells */
.gallery {
  align-items: center;
}

/* Items stretch to fill cell height (default) */
.gallery {
  align-items: stretch;
}
```

**When to Use**: When you want all items aligned the same way vertically.

**Common Mistakes**:
- ❌ Using when items are already full height (no visible effect)
- ✅ Useful when items have varying heights

**Restaurant Example**: "All food images top-aligned in menu cards" = `align-items: start`.

---

## Grid Item Properties

These properties go on the **child elements** (the grid items):

### 8. `grid-column`

**Syntax**:
```css
.item {
  grid-column: 1 / 3;  /* Start at column 1, end before column 3 */
}

/* Or shorthand */
.item {
  grid-column: span 2;  /* Span across 2 columns */
}
```

**Purpose**: Controls which columns an item spans across.

**Example**:
```css
/* Item spans columns 1-3 (takes up 2 columns) */
.featured-card {
  grid-column: 1 / 3;
}

/* Item spans 2 columns from wherever it starts */
.wide-card {
  grid-column: span 2;
}

/* Item starts at column 2, spans 1 column */
.item {
  grid-column: 2;
}
```

**When to Use**: When specific items need to be wider than one column.

**Common Mistakes**:
- ❌ Confusing line numbers (lines vs cells)
- ❌ Overlapping items unintentionally
- ✅ Use Chrome DevTools Grid overlay to see line numbers

**Restaurant Example**: "Featured dish takes up 2 menu columns instead of 1" = `grid-column: span 2`.

---

### 9. `grid-row`

**Syntax**:
```css
.item {
  grid-row: 1 / 3;  /* Start at row 1, end before row 3 */
}

/* Or shorthand */
.item {
  grid-row: span 2;  /* Span across 2 rows */
}
```

**Purpose**: Controls which rows an item spans across.

**Example**:
```css
/* Item spans rows 1-3 (takes up 2 rows) */
.tall-card {
  grid-row: 1 / 3;
}

/* Item spans 2 rows from wherever it starts */
.tall-card {
  grid-row: span 2;
}
```

**When to Use**: When specific items need to be taller than one row.

**Common Mistakes**:
- ❌ Forgetting grid grows automatically (rows usually auto)
- ✅ Useful for featured items that should be taller

**Restaurant Example**: "Restaurant logo takes up top 2 rows of menu board" = `grid-row: span 2`.

---

### 10. `grid-area`

**Syntax**:
```css
.item {
  grid-area: header;  /* Assign to named area */
}

/* Or specify row/column positions */
.item {
  grid-area: 1 / 2 / 3 / 4;  /* row-start / col-start / row-end / col-end */
}
```

**Purpose**: Assigns item to a named grid area OR specifies all positions.

**Example**:
```css
/* With named areas (from grid-template-areas) */
header {
  grid-area: header;
}

aside {
  grid-area: sidebar;
}

/* Or manual positioning */
.featured {
  grid-area: 1 / 1 / 2 / 3;  /* Row 1, columns 1-3 */
}
```

**When to Use**: With `grid-template-areas` for semantic layouts.

**Common Mistakes**:
- ❌ Misspelling area name (must match template exactly)
- ✅ Area names are case-sensitive and must match

**Restaurant Example**: "Assign logo to HEADER area of menu board" = `grid-area: header`.

---

## Responsive Grid Magic

### 11. `repeat()` Function

**Syntax**:
```css
.container {
  grid-template-columns: repeat(3, 1fr);  /* Repeat "1fr" 3 times */
}
```

**Purpose**: Shorthand for repeating column/row patterns.

**Example**:
```css
/* Instead of writing 1fr 1fr 1fr */
.gallery {
  grid-template-columns: repeat(3, 1fr);
}

/* Instead of writing 100px 1fr 100px 1fr */
.gallery {
  grid-template-columns: repeat(2, 100px 1fr);
}
```

**When to Use**: Any time you're repeating a pattern.

**Common Mistakes**:
- ❌ Forgetting repeat() is a function (needs parentheses)
- ✅ `repeat(3, 1fr)` NOT `repeat 3 1fr`

**Restaurant Example**: "3 equal columns for Appetizers, Entrees, Desserts" = `repeat(3, 1fr)`.

---

### 12. `auto-fit` & `auto-fill`

**Syntax**:
```css
.container {
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}
```

**Purpose**: Automatically adjusts number of columns based on container width.

**Example**:
```css
/* Fits as many 250px+ columns as possible */
.gallery {
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}

/* auto-fill creates empty tracks, auto-fit collapses them */
.gallery {
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
}
```

**When to Use**: Responsive grids without media queries!

**Common Mistakes**:
- ❌ Using auto-fit without minmax() (doesn't work)
- ❌ Minimum too small (100px = too many columns)
- ✅ Use 200-300px minimum for card layouts

**Restaurant Example**: "Menu adjusts from 3 columns (desktop) to 1 column (mobile) automatically" = `auto-fit with minmax`.

---

### 13. `minmax()` Function

**Syntax**:
```css
.container {
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                                          ↑              ↑
                                       minimum        maximum
}
```

**Purpose**: Sets minimum and maximum size for grid tracks.

**Example**:
```css
/* Columns are minimum 250px, maximum 1fr (flexible) */
.gallery {
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}

/* Rows are minimum 200px, maximum 300px */
.gallery {
  grid-template-rows: repeat(3, minmax(200px, 300px));
}
```

**When to Use**: Responsive grids, controlled sizing.

**Common Mistakes**:
- ❌ First value too small (cards become unreadable)
- ❌ Second value too restrictive (no flexibility)
- ✅ First value = readable minimum, second value = 1fr for flexibility

**Restaurant Example**: "Menu items are minimum 250px wide (readable), but grow to fill space" = `minmax(250px, 1fr)`.

---

## fr Unit Explained

**What is `fr`?**: Flexible fraction - divides available space into pieces.

**How it works**:
```css
/* 3 equal columns (each gets 1/3 of space) */
grid-template-columns: 1fr 1fr 1fr;

/* First column gets 2/4 (50%), others get 1/4 (25%) each */
grid-template-columns: 2fr 1fr 1fr;

/* First fixed at 200px, rest split equally */
grid-template-columns: 200px 1fr 1fr;
```

**Math**:
- `1fr 1fr 1fr` = 1+1+1 = 3 total pieces → each gets 1/3
- `2fr 1fr 1fr` = 2+1+1 = 4 total pieces → 2/4, 1/4, 1/4
- `3fr 1fr` = 3+1 = 4 total pieces → 3/4, 1/4

**When to Use**: When you want flexible, responsive columns.

**Restaurant Example**: "Pizza has 8 slices. You take 3 slices (3fr), friend takes 2 slices (2fr), other friend takes 3 slices (3fr)." That's how fr divides space!

---

## The Magic Responsive Formula

**Copy This for Responsive Grids**:

```css
.responsive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}
```

**What this does**:
- Desktop (1200px): Fits 4 columns (1200 ÷ 250 = 4)
- Tablet (768px): Fits 3 columns (768 ÷ 250 = 3)
- Mobile (375px): Fits 1 column (375 ÷ 250 = 1)
- NO media queries needed!

**Adjust the minimum** (250px) based on your content:
- Cards with lots of text: 300px minimum
- Image-only cards: 200px minimum
- Large cards: 350-400px minimum

---

## Quick Decision Tree

**"Which Grid property do I need?"**

```
Need to activate grid? → display: grid
Need columns? → grid-template-columns
Need rows? → grid-template-rows (usually auto is fine)
Need spacing? → gap
Need responsive grid? → repeat(auto-fit, minmax(250px, 1fr))
Need item to span multiple cells? → grid-column or grid-row
Need named layout areas? → grid-template-areas + grid-area
```

---

## Common Patterns

### Pattern 1: Simple Photo Gallery
```css
.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
```

### Pattern 2: Responsive Card Grid
```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}
```

### Pattern 3: Page Layout with Sidebar
```css
.page-layout {
  display: grid;
  grid-template-columns: 250px 1fr;
  grid-template-rows: 100px 1fr 50px;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  gap: 1rem;
}

header { grid-area: header; }
aside { grid-area: sidebar; }
main { grid-area: main; }
footer { grid-area: footer; }
```

### Pattern 4: Instagram-Style Grid
```css
.instagram-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 0.5rem;
}

.instagram-grid img {
  width: 100%;
  aspect-ratio: 1;  /* Square images */
  object-fit: cover;
}
```

---

## Debugging Tips

**Grid not showing?**
1. Check: Did you add `display: grid` to container?
2. Check: Do you have `grid-template-columns` defined?
3. Use Chrome DevTools Grid overlay (right-click element → Inspect → click "grid" badge)

**Items overlapping?**
1. Check: Are you using `grid-column` or `grid-row` correctly?
2. Check: Do area names match exactly (case-sensitive)?
3. Use DevTools Grid overlay to visualize

**Responsive grid not adapting?**
1. Check: Are you using `auto-fit` with `minmax()`?
2. Check: Is minimum in minmax() too small or too large?
3. Test in DevTools responsive mode (Ctrl+Shift+M)

---

## Version Info

**Version**: 1.0
**Created**: 2025-11-09
**Day**: 11 (Phase 1 Week 3)
**Total Pages**: 3 pages (printable)

---

**END OF CSS GRID REFERENCE**
