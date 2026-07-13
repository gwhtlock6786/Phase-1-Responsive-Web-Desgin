# Flexbox Properties Reference - Day 8

**Quick Reference for CSS Flexbox Layout**
**Phase 1 Week 2 Day 8 - Digital Foundations**

---

## Container Properties (Put on Parent Element)

These properties go on the element that has `display: flex`. This element becomes the **flex container** and controls how its children (flex items) are laid out.

---

### 1. display: flex

**Syntax**:
```css
.container {
  display: flex;
}
```

**Purpose**: Makes an element a flex container. All direct children automatically become flex items and line up in a row.

**When to Use**: Every time you want to use Flexbox! This is the required starting property.

**Example**:
```css
nav {
  display: flex; /* Navigation links will line up horizontally */
}
```

**Restaurant Example**: Like setting up a display case - once you say "this is a display case", everything you put inside automatically follows display case rules.

**Common Mistake**: Forgetting this property entirely and expecting justify-content or align-items to work (they won't without display: flex).

---

### 2. flex-direction

**Syntax**:
```css
.container {
  display: flex;
  flex-direction: row; /* or column, row-reverse, column-reverse */
}
```

**Purpose**: Controls the main axis direction - whether items flow left-to-right (row) or top-to-bottom (column).

**Values**:
- `row` (default) - Items line up left to right →
- `column` - Items stack top to bottom ↓
- `row-reverse` - Items line up right to left ←
- `column-reverse` - Items stack bottom to top ↑

**When to Use**:
- `row`: Horizontal navigation, card grids (default, often not written)
- `column`: Vertical menus, stacked content

**Example**:
```css
/* Horizontal navigation */
nav {
  display: flex;
  flex-direction: row; /* Usually you can skip this - it's default */
}

/* Vertical sidebar menu */
.sidebar-menu {
  display: flex;
  flex-direction: column;
}
```

**Restaurant Example**: Row = desserts lined up across the display case. Column = ingredients stacked in a prep station tower.

**Common Mistake**: When you change to `column`, remember that justify-content and align-items swap their meaning (main axis rotates 90 degrees)!

---

### 3. justify-content

**Syntax**:
```css
.container {
  display: flex;
  justify-content: flex-start; /* or center, flex-end, space-between, space-around, space-evenly */
}
```

**Purpose**: Controls horizontal spacing of items along the main axis (left-to-right in row layout).

**Values**:

| Value | Visual | Description |
|-------|--------|-------------|
| `flex-start` | `[1][2][3]      ` | Items bunched at start (left) |
| `center` | `    [1][2][3]    ` | Items grouped in center |
| `flex-end` | `      [1][2][3]` | Items bunched at end (right) |
| `space-between` | `[1]    [2]    [3]` | Space **between** items only, not edges |
| `space-around` | ` [1]  [2]  [3] ` | Equal space **around** each item |
| `space-evenly` | ` [1]   [2]   [3] ` | Perfectly equal gaps everywhere |

**When to Use**:
- `flex-start`: Default, rarely needed explicitly
- `center`: Centering buttons, logo in header
- `space-between`: **Most common for navigation** - spreads items across full width
- `space-around`: Card grids, evenly spaced sections
- `space-evenly`: When you want mathematically perfect equal spacing

**Example**:
```css
/* Navigation with links spread across full width */
nav {
  display: flex;
  justify-content: space-between;
}

/* Centered button group */
.button-group {
  display: flex;
  justify-content: center;
}
```

**Restaurant Example**: `space-between` = first menu section at left edge, last section at right edge, others evenly spaced. Like organizing sections on a menu board to use full width.

**Common Mistake**: Confusing `justify-content` (horizontal) with `align-items` (vertical). Remember: **justify = horizontal spacing**.

---

### 4. align-items

**Syntax**:
```css
.container {
  display: flex;
  align-items: stretch; /* or flex-start, center, flex-end, baseline */
}
```

**Purpose**: Controls vertical alignment of items along the cross axis (top-to-bottom in row layout).

**Values**:

| Value | Visual | Description |
|-------|--------|-------------|
| `flex-start` | `┌─────┐`<br>`│[Items]│`<br>`│       │` | Items at top |
| `center` | `┌─────┐`<br>`│       │`<br>`│[Items]│` | Items centered vertically |
| `flex-end` | `┌─────┐`<br>`│       │`<br>`│[Items]│` | Items at bottom |
| `stretch` | `┌─────┐`<br>`│[Items]│`<br>`│stretch│` | Items stretch to fill height (default) |
| `baseline` | Text baselines aligned | Items aligned by text baseline |

**When to Use**:
- `center`: **Most common** - vertically center navigation links, content in containers
- `flex-start`: Items stick to top (when you want uneven heights)
- `stretch`: Default - good for equal-height cards
- `baseline`: Text-heavy layouts where baseline matters

**Example**:
```css
/* Navigation with vertically centered links */
nav {
  display: flex;
  align-items: center; /* Links centered in 60px tall nav */
  height: 60px;
}

/* Card grid with equal-height cards */
.card-container {
  display: flex;
  align-items: stretch; /* All cards same height */
}
```

**Restaurant Example**: Menu item name, price, and description all centered vertically in their row = `align-items: center`.

**Common Mistake**: Not giving the container enough height to see vertical alignment. If container is only as tall as the items, you won't see `align-items` working!

**Memory Trick**: **align = vertical alignment** | **justify = horizontal spacing**

---

### 5. flex-wrap

**Syntax**:
```css
.container {
  display: flex;
  flex-wrap: nowrap; /* or wrap, wrap-reverse */
}
```

**Purpose**: Controls whether items stay on one line or can wrap to multiple rows when they don't fit.

**Values**:
- `nowrap` (default) - All items squeeze onto one line, even if they have to shrink
- `wrap` - Items wrap to next row if they don't fit
- `wrap-reverse` - Items wrap to next row above instead of below

**When to Use**:
- `nowrap`: When you want items to always stay on one line (navigation)
- `wrap`: **Essential for responsive card grids** - cards move to new rows on smaller screens

**Example**:
```css
/* Card grid that wraps responsively */
.card-container {
  display: flex;
  flex-wrap: wrap; /* Cards move to new rows when they don't fit */
  gap: 2rem;
}

.card {
  width: 300px; /* Cards need a width to wrap properly */
}
```

**Restaurant Example**: Dessert display case with one shelf = `nowrap` (all desserts squeeze onto one shelf). Multiple shelves = `wrap` (desserts move to next shelf when first shelf is full).

**Common Mistake**: Forgetting to give items a fixed width. Without a width, items shrink to fit one row instead of wrapping. **Items need `width` to wrap!**

---

### 6. gap

**Syntax**:
```css
.container {
  display: flex;
  gap: 1rem; /* or any spacing value like 20px, 2rem, etc. */
}
```

**Purpose**: Adds space **between** flex items (not before first or after last item).

**Values**: Any CSS length unit (px, rem, em, %, etc.)
- `gap: 1rem` - 1rem space between all items (horizontal and vertical)
- `gap: 2rem 1rem` - 2rem vertical gap, 1rem horizontal gap

**When to Use**: Whenever you want consistent spacing between flex items (navigation links, cards, buttons).

**Example**:
```css
/* Card grid with 2rem space between cards */
.card-container {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem; /* Clean spacing without complex margins */
}

/* Navigation with 1rem between links */
nav {
  display: flex;
  gap: 1rem;
}
```

**Restaurant Example**: Space between plates on a buffet table = `gap`. Clean, even spacing without having to manually position each plate.

**Common Mistake**: Using margins on items instead of gap on container. `gap` is cleaner and easier!

**Browser Support**: Works in all modern browsers. If supporting very old browsers (pre-2020), use margins as fallback.

---

## Item Properties (Put on Child Elements)

These properties go on the flex items themselves (the children of the flex container). They're less commonly used than container properties, but powerful for specific needs.

---

### 7. flex-grow

**Syntax**:
```css
.item {
  flex-grow: 0; /* or any positive number */
}
```

**Purpose**: Controls how much an item grows to fill available space compared to other items.

**Values**:
- `0` (default) - Item doesn't grow
- `1` - Item grows to fill space equally with other items
- `2` - Item grows twice as much as items with `flex-grow: 1`

**When to Use**: When you want one item to take up more space than others (like a search bar in navigation taking remaining space).

**Example**:
```css
/* Search bar takes up remaining space in navigation */
nav {
  display: flex;
}

.nav-link {
  flex-grow: 0; /* Links stay their natural size */
}

.search-bar {
  flex-grow: 1; /* Search bar fills remaining space */
}
```

**Restaurant Example**: Menu board with sections - main entrees section gets more space (flex-grow: 2) than desserts (flex-grow: 1).

**Common Mistake**: Using flex-grow on all items equally and expecting specific sizes. All items with flex-grow: 1 will be equal width.

---

### 8. flex-shrink

**Syntax**:
```css
.item {
  flex-shrink: 1; /* or 0, or any positive number */
}
```

**Purpose**: Controls whether an item can shrink if space is tight.

**Values**:
- `1` (default) - Item can shrink
- `0` - Item maintains its size, won't shrink

**When to Use**: Rarely needed. Use when you want to prevent specific items from shrinking (like keeping a logo at full size).

**Example**:
```css
/* Logo stays full size, other items can shrink */
.logo {
  flex-shrink: 0; /* Logo won't get smaller */
  width: 150px;
}

.nav-link {
  flex-shrink: 1; /* Links can shrink if needed */
}
```

**Restaurant Example**: Restaurant name sign stays full size (flex-shrink: 0), menu sections can get smaller if needed (flex-shrink: 1).

**Common Mistake**: Not realizing flex-shrink is default behavior. Items shrink by default, so you only need to specify flex-shrink: 0 when you DON'T want shrinking.

---

### 9. flex-basis

**Syntax**:
```css
.item {
  flex-basis: auto; /* or any size like 200px, 30%, etc. */
}
```

**Purpose**: Sets the initial size of an item before growing or shrinking.

**Values**:
- `auto` (default) - Size based on content
- `200px`, `30%`, `10rem`, etc. - Specific size

**When to Use**: Advanced layouts where you need precise control over item sizing before flex-grow/flex-shrink.

**Example**:
```css
/* Cards start at 300px, can grow/shrink from there */
.card {
  flex-basis: 300px;
  flex-grow: 0;
  flex-shrink: 1;
}
```

**Restaurant Example**: Each menu section starts at 200px wide (flex-basis), then adjusts based on content and available space.

**Common Mistake**: Confusing flex-basis with width. For most cases, just use `width`. flex-basis is for advanced scenarios.

**Shorthand**: `flex: 0 1 auto` = `flex-grow: 0; flex-shrink: 1; flex-basis: auto;`

---

### 10. align-self

**Syntax**:
```css
.item {
  align-self: auto; /* or flex-start, center, flex-end, stretch, baseline */
}
```

**Purpose**: Overrides the container's `align-items` for this specific item.

**Values**: Same as `align-items` (flex-start, center, flex-end, stretch, baseline)

**When to Use**: When one item needs different vertical alignment than the rest.

**Example**:
```css
/* Most items centered, but logo at top */
nav {
  display: flex;
  align-items: center; /* All items centered */
}

.logo {
  align-self: flex-start; /* Logo aligns to top instead */
}
```

**Restaurant Example**: Most menu items centered vertically, but "Chef's Special" badge aligned to top of its row.

**Common Mistake**: Putting align-self on every item instead of using align-items on container. Use align-items for all items, align-self for exceptions.

---

## Quick Decision Tree

**Starting a Flexbox Layout?**
1. Add `display: flex` to container ✅
2. Need items in column? → `flex-direction: column`
3. Need horizontal spacing? → `justify-content: [value]`
4. Need vertical alignment? → `align-items: [value]`
5. Need wrapping (cards)? → `flex-wrap: wrap`
6. Need spacing between items? → `gap: [value]`

**Common Patterns**:

**Horizontal Navigation**:
```css
nav {
  display: flex;
  justify-content: space-between; /* or space-around */
  align-items: center;
  gap: 1rem;
}
```

**Responsive Card Grid**:
```css
.card-container {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center; /* or flex-start */
}

.card {
  width: 300px; /* Cards need width to wrap */
}
```

**Centered Content (both directions)**:
```css
.center-box {
  display: flex;
  justify-content: center; /* Horizontal */
  align-items: center; /* Vertical */
  height: 300px; /* Container needs height for vertical centering */
}
```

---

## Visual Reference

### Container (Parent) vs Items (Children)

```
┌─────────────────────────────────────────┐
│  FLEX CONTAINER                         │ ← display: flex goes here
│  (parent element)                       │ ← justify-content, align-items, gap
│                                         │
│  ┌──────────┐  ┌──────────┐  ┌────────┐│
│  │  ITEM 1  │  │  ITEM 2  │  │ ITEM 3 ││ ← Automatically become flex items
│  │ (child)  │  │ (child)  │  │(child) ││ ← No special CSS required
│  └──────────┘  └──────────┘  └────────┘│
│                                         │
└─────────────────────────────────────────┘
```

### Main Axis vs Cross Axis

```
flex-direction: row (default)

        justify-content controls this axis →
┌──────────────────────────────────────┐
│  [Item 1]  [Item 2]  [Item 3]        │
└──────────────────────────────────────┘
    ↑
align-items controls this axis


flex-direction: column

align-items controls this axis →
┌────────┐
│ Item 1 │  ↑
│ Item 2 │  │ justify-content controls this axis
│ Item 3 │  ↓
└────────┘
```

---

## Common Mistakes Summary

1. ❌ Forgetting `display: flex` on container
2. ❌ Confusing justify-content (horizontal) and align-items (vertical)
3. ❌ Cards not wrapping because no `flex-wrap: wrap` or no item width
4. ❌ Expecting vertical alignment without enough container height
5. ❌ Using `text-align: center` when you mean `justify-content: center`
6. ❌ Putting flex properties on items instead of container
7. ❌ Forgetting direct children rule (only direct children become flex items, not grandchildren)

---

## Browser Compatibility

✅ **All modern browsers support Flexbox** (Chrome, Firefox, Safari, Edge)
✅ **Works perfectly offline** - no internet needed
✅ **Mobile-friendly** - works on all devices

**Note for Tier 2**: Flexbox is fully supported on all computers in your facility. No compatibility concerns!

---

## Need More Help?

**Ask chatPCC**:
- "Explain justify-content vs align-items with examples"
- "Show me 3 ways to use Flexbox for navigation"
- "Why aren't my cards wrapping? [paste code]"
- "What's the difference between space-between and space-around?"

**Check DevTools**:
- Right-click element → Inspect
- Look for `display: flex` in Styles panel
- Try changing values live to see effects

**Review Examples**:
- `Phase-1/examples/day-8-flexbox-navigation/`
- `Phase-1/examples/day-8-card-layouts/`

---

**Version**: 1.0
**Created**: 2025-11-08
**For**: Phase 1 Week 2 Day 8
**Tier**: 2 (Limited Internet, Local Infrastructure)

---

**Print this reference and keep it by your computer while coding!**
