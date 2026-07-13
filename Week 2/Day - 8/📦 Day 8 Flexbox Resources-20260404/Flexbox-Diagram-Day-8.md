# Flexbox Visual Diagram - Day 8

**Visual Reference Poster for CSS Flexbox**
**Phase 1 Week 2 Day 8 - Digital Foundations**

---

## The Flexbox Model

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│  FLEX CONTAINER (Parent Element)                               │
│  Properties: display: flex, justify-content, align-items, etc. │
│                                                                 │
│  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐       │
│  │              │   │              │   │              │       │
│  │   FLEX       │   │   FLEX       │   │   FLEX       │       │
│  │   ITEM 1     │   │   ITEM 2     │   │   ITEM 3     │       │
│  │  (Child)     │   │  (Child)     │   │  (Child)     │       │
│  │              │   │              │   │              │       │
│  └──────────────┘   └──────────────┘   └──────────────┘       │
│                                                                 │
│  Direct children automatically become flex items               │
│  (no special CSS required on items)                            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Key Concept**: You control the **container** (parent), and the **items** (children) automatically follow the layout rules.

---

## Main Axis vs Cross Axis

### When `flex-direction: row` (Default - Horizontal)

```
                    MAIN AXIS →
         (justify-content controls this)

    ┌─────────────────────────────────────┐
    │                                     │
C   │   [Item 1]   [Item 2]   [Item 3]   │
R   │                                     │
O   └─────────────────────────────────────┘
S
S

A   (align-items controls this)
X
I
S
↓
```

**Remember**:
- **Main Axis** = Direction items flow (horizontal in row)
- **Cross Axis** = Perpendicular to main axis (vertical in row)
- **justify-content** = Main axis spacing (horizontal ↔)
- **align-items** = Cross axis alignment (vertical ↕)

---

### When `flex-direction: column` (Vertical)

```
        CROSS AXIS →
   (align-items controls this)

    ┌──────────────┐
    │              │  ↑
    │   Item 1     │  │
    │              │  │
    ├──────────────┤  │
    │              │  │  MAIN AXIS
    │   Item 2     │  │  (justify-content
    │              │  │   controls this)
    ├──────────────┤  │
    │              │  │
    │   Item 3     │  │
    │              │  ↓
    └──────────────┘
```

**Important**: When you change `flex-direction` to column, the axes swap!
- Main axis becomes vertical (top to bottom)
- Cross axis becomes horizontal (left to right)

---

## Restaurant Menu Board Analogy

**Horizontal Menu Board** (flex-direction: row)

```
┌────────────────────────────────────────────────────────────┐
│                                                            │
│   [APPETIZERS]    [ENTREES]    [DESSERTS]    [DRINKS]     │ ← Items spread across
│                                                            │   (justify-content)
└────────────────────────────────────────────────────────────┘
         ↑                ↑               ↑           ↑
    Centered       All centered vertically    (align-items: center)
```

**The menu board is the flex container**
**The sections (Appetizers, Entrees, etc.) are flex items**

- `display: flex` = Set up the menu board to arrange sections
- `justify-content: space-between` = Spread sections across full width
- `align-items: center` = Center section names vertically in the board

---

## justify-content (Main Axis Spacing)

**Visual Comparison of All Values**:

```
flex-start (default):
┌──────────────────────────────────────┐
│[1][2][3]                             │
└──────────────────────────────────────┘

center:
┌──────────────────────────────────────┐
│            [1][2][3]                 │
└──────────────────────────────────────┘

flex-end:
┌──────────────────────────────────────┐
│                             [1][2][3]│
└──────────────────────────────────────┘

space-between: ← MOST COMMON FOR NAVIGATION
┌──────────────────────────────────────┐
│[1]           [2]           [3]       │
└──────────────────────────────────────┘
 ↑ First at    ↑ Others     ↑ Last at
   left edge     evenly        right edge
                spaced

space-around:
┌──────────────────────────────────────┐
│  [1]       [2]       [3]             │
└──────────────────────────────────────┘
 ↑ Small    ↑ Bigger  ↑ Small
   edge       gap      edge
   space               space

space-evenly:
┌──────────────────────────────────────┐
│   [1]      [2]      [3]              │
└──────────────────────────────────────┘
 ↑ Equal   ↑ Equal   ↑ Equal
   gaps      gaps      gaps
```

**When to Use**:
- `space-between` → Navigation menus, button groups (no wasted edge space)
- `center` → Centered content, single button, logo
- `space-around` → Card grids, evenly distributed sections
- `space-evenly` → When you want mathematically perfect spacing

---

## align-items (Cross Axis Alignment)

**Visual Comparison of All Values**:

```
flex-start (items at top):
┌──────────────────────────────────────┐
│ [Item 1]  [Item 2]  [Item 3]         │
│                                      │
│                                      │
└──────────────────────────────────────┘

center (items centered vertically): ← MOST COMMON
┌──────────────────────────────────────┐
│                                      │
│ [Item 1]  [Item 2]  [Item 3]         │
│                                      │
└──────────────────────────────────────┘

flex-end (items at bottom):
┌──────────────────────────────────────┐
│                                      │
│                                      │
│ [Item 1]  [Item 2]  [Item 3]         │
└──────────────────────────────────────┘

stretch (items fill height - default):
┌──────────────────────────────────────┐
│ ┌─────┐  ┌─────┐  ┌─────┐            │
│ │Item1│  │Item2│  │Item3│            │
│ │     │  │     │  │     │            │
│ └─────┘  └─────┘  └─────┘            │
└──────────────────────────────────────┘
```

**When to Use**:
- `center` → Navigation links, vertically centered content (most common)
- `stretch` → Equal-height cards, uniform item heights (default)
- `flex-start` → Items naturally at top
- `flex-end` → Items stick to bottom

**Note**: Container must have height for `align-items` to be visible!

---

## flex-wrap (Responsive Wrapping)

**Without flex-wrap (default: nowrap)**:

```
Wide screen:
┌────────────────────────────────────────────────┐
│ [Card 1] [Card 2] [Card 3] [Card 4] [Card 5]  │ ← All on one row
└────────────────────────────────────────────────┘

Narrow screen:
┌──────────┐
│[1][2][3][4][5]│ ← Cards squish together!
└──────────┘
```

**With flex-wrap: wrap**:

```
Wide screen:
┌────────────────────────────────────────────────┐
│ [Card 1] [Card 2] [Card 3]                     │ ← 3 cards fit
│ [Card 4] [Card 5] [Card 6]                     │ ← Wrap to next row
└────────────────────────────────────────────────┘

Medium screen:
┌──────────────────────────┐
│ [Card 1] [Card 2]        │ ← 2 cards fit
│ [Card 3] [Card 4]        │
│ [Card 5] [Card 6]        │
└──────────────────────────┘

Narrow screen:
┌──────────┐
│ [Card 1] │ ← 1 card fits
│ [Card 2] │
│ [Card 3] │
│ [Card 4] │
│ [Card 5] │
│ [Card 6] │
└──────────┘
```

**Key Requirements for Wrapping**:
1. Container must have `flex-wrap: wrap`
2. Items must have a set width (like `width: 300px`)

**Without a width, items shrink instead of wrapping!**

---

## Quick Reference: Common Patterns

### Pattern 1: Horizontal Navigation

```
HTML:
<nav class="nav">
  <a href="#">Home</a>
  <a href="#">About</a>
  <a href="#">Contact</a>
</nav>

CSS:
.nav {
  display: flex;
  justify-content: space-around; /* or space-between */
  align-items: center;
  gap: 1rem;
}
```

**Visual Result**:
```
┌──────────────────────────────────────┐
│  [Home]    [About]    [Contact]      │
└──────────────────────────────────────┘
```

---

### Pattern 2: Centered Content

```
HTML:
<div class="hero">
  <h1>Welcome!</h1>
</div>

CSS:
.hero {
  display: flex;
  justify-content: center; /* Horizontal */
  align-items: center; /* Vertical */
  height: 300px; /* Height required! */
}
```

**Visual Result**:
```
┌──────────────────────────┐
│                          │
│      [Welcome!]          │ ← Centered both ways
│                          │
└──────────────────────────┘
```

---

### Pattern 3: Responsive Card Grid

```
HTML:
<div class="cards">
  <div class="card">Card 1</div>
  <div class="card">Card 2</div>
  <div class="card">Card 3</div>
</div>

CSS:
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
}

.card {
  width: 300px; /* Width required for wrapping! */
}
```

**Visual Result** (adapts to screen size):
```
Wide: [Card 1] [Card 2] [Card 3]
Medium: [Card 1] [Card 2]
        [Card 3]
Narrow: [Card 1]
        [Card 2]
        [Card 3]
```

---

## Common Mistakes (Visual)

### Mistake 1: No `display: flex` on Container

❌ **Wrong**:
```css
.container {
  justify-content: center; /* Does NOTHING! */
}
```

```
Result: [Item 1]  [Item 2]  [Item 3]  ← Items stack (no Flexbox)
```

✅ **Right**:
```css
.container {
  display: flex; /* REQUIRED! */
  justify-content: center;
}
```

```
Result:     [Item 1]  [Item 2]  [Item 3]  ← Items centered
```

---

### Mistake 2: Cards Not Wrapping

❌ **Wrong**:
```css
.cards { flex-wrap: wrap; }
.card { /* No width! */ }
```

```
Result: [Card 1][Card 2][Card 3][Card 4][Card 5]  ← All on one row, squished
```

✅ **Right**:
```css
.cards { flex-wrap: wrap; }
.card { width: 300px; } /* Width required! */
```

```
Result: [Card 1]  [Card 2]  [Card 3]
        [Card 4]  [Card 5]              ← Cards wrap properly
```

---

### Mistake 3: No Height for Vertical Centering

❌ **Wrong**:
```css
.container {
  display: flex;
  align-items: center; /* Won't see effect! */
  /* No height */
}
```

```
Result: [Item]  ← Container only as tall as item, can't see centering
```

✅ **Right**:
```css
.container {
  display: flex;
  align-items: center;
  height: 200px; /* Height required! */
}
```

```
Result: ┌────────┐
        │        │
        │ [Item] │ ← Item centered in tall container
        │        │
        └────────┘
```

---

## Decision Flowchart

```
START: What do I want to do?

├─ Arrange items in a row?
│  ├─ Add: display: flex ✓
│  ├─ Horizontal spacing? → justify-content: [value]
│  ├─ Vertical centering? → align-items: center
│  └─ Space between items? → gap: 1rem
│
├─ Center something both ways?
│  ├─ Add: display: flex ✓
│  ├─ justify-content: center (horizontal)
│  ├─ align-items: center (vertical)
│  └─ Container needs height: 300px
│
├─ Responsive card grid?
│  ├─ Add: display: flex ✓
│  ├─ flex-wrap: wrap (allow wrapping)
│  ├─ gap: 2rem (spacing)
│  ├─ justify-content: center (center cards)
│  └─ Cards need width: 300px (essential!)
│
└─ Vertical stack?
   ├─ Add: display: flex ✓
   ├─ flex-direction: column (stack vertically)
   ├─ align-items: center (center horizontally)
   └─ gap: 1rem (spacing)
```

---

## Memory Tricks

**justify-content vs align-items**:
- **justify** = **Jesus** on a sideways cross = **horizontal** →
- **align** = **up and down alignment** = **vertical** ↕

**space-between vs space-around**:
- **space-between** = space **BETWEEN** items only (no edges)
  ```[Item]····[Item]····[Item]```
- **space-around** = space **AROUND** each item (includes edges)
  ```··[Item]····[Item]····[Item]··```

**flex-wrap requires width**:
- Think: "Items need to know HOW WIDE they should be to decide when to wrap"
- No width = items shrink forever = no wrapping

---

**Print this poster and keep it visible while coding!**

**Version**: 1.0
**Created**: 2025-11-08
**For**: Phase 1 Week 2 Day 8
**Tier**: 2 (Limited Internet, Local Infrastructure)
