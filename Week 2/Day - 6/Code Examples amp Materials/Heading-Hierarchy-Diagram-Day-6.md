# Heading Hierarchy Visual Diagram - Day 6

**Print this poster-sized and hang it on the classroom wall!**

---

## 🎯 The Golden Rule

**ONE h1 per page. Descend one level at a time. Never skip levels.**

---

## 📊 Visual Hierarchy Tree

```
┌─────────────────────────────────────────────────────────────┐
│                         <h1>                                │
│                   Main Page Title                           │
│               (ONLY ONE PER PAGE!)                          │
│                                                             │
│         Example: "About Joe's Pizza"                        │
└─────────────────────────────────────────────────────────────┘
                         │
         ┌───────────────┴───────────────┐
         ↓                               ↓
   ┌──────────┐                    ┌──────────┐
   │   <h2>   │                    │   <h2>   │
   │ Section  │                    │ Section  │
   │  Title   │                    │  Title   │
   │          │                    │          │
   │"Our Story"│                   │"Our Values"│
   └──────────┘                    └──────────┘
         │                               │
    ┌────┴────┐                    ┌────┴────┐
    ↓         ↓                    ↓         ↓
┌────────┐ ┌────────┐         ┌────────┐ ┌────────┐
│  <h3>  │ │  <h3>  │         │  <h3>  │ │  <h3>  │
│Subsect │ │Subsect │         │Subsect │ │Subsect │
│        │ │        │         │        │ │        │
│"Early  │ │"Growing"│        │"Quality"│ │"Community"│
│ Years" │ │"Business"│       │"Ingred."│ │ "First"│
└────────┘ └────────┘         └────────┘ └────────┘
     │           │                  │           │
     ↓           ↓                  ↓           ↓
 ┌──────┐   ┌──────┐          ┌──────┐   ┌──────┐
 │ <h4> │   │ <h4> │          │ <h4> │   │ <h4> │
 │Detail│   │Detail│          │Detail│   │Detail│
 └──────┘   └──────┘          └──────┘   └──────�┘
```

---

## 🍕 Restaurant Menu Analogy

```
┌─────────────────────────────────────────────────────────┐
│         h1: JOE'S PIZZA MENU                            │
│            (Restaurant Name)                            │
│                                                         │
│    ONE main title for the entire menu                  │
└─────────────────────────────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        ↓               ↓               ↓
   ┌─────────┐     ┌─────────┐    ┌─────────┐
   │ h2: APP │     │ h2: ENT │    │ h2: DES │
   │ ETIZERS │     │  REES   │    │ SERTS   │
   └─────────┘     └─────────┘    └─────────┘
        │               │               │
    ┌───┴───┐       ┌───┴───┐       ┌──┴───┐
    ↓       ↓       ↓       ↓       ↓      ↓
┌────────┐┌────────┐┌────────┐┌────────┐┌────────┐┌────────┐
│h3:Class││h3:Spec ││h3:Pizza││h3:Pasta││h3:Cakes││h3:Gelato│
│  sic   ││ ialty  ││        ││        ││        ││        │
└────────┘└────────┘└────────┘└────────┘└────────┘└────────┘
    │        │           │         │         │         │
    ↓        ↓           ↓         ↓         ↓         ↓
┌──────┐ ┌──────┐   ┌──────┐  ┌──────┐  ┌──────┐ ┌──────┐
│h4:Gar││ h4:Bru │  │h4:Marg││ h4:Carb││ h4:Tira││ h4:Van│
│lic   ││schetta │  │ herita││  onara ││  misu  ││ illa  │
│Bread ││        │  │        ││        ││        ││       │
└──────┘ └──────┘   └──────┘  └──────┘  └──────┘ └──────┘
```

**Notice**:
- **h1** = Restaurant Menu (ONE title)
- **h2** = Major sections (Appetizers, Entrees, Desserts)
- **h3** = Subsections within each major section
- **h4** = Individual items within subsections
- **Never skip**: Don't jump from h1 (Menu) to h4 (Garlic Bread)

---

## ✅ CORRECT Hierarchy Examples

### Example 1: About Page

```html
<body>
  <h1>About Joe's Pizza</h1>           ← ONE h1 (main page title)

  <h2>Our Story</h2>                   ← h2 (major section)
    <h3>The Early Years</h3>           ← h3 (subsection of Story)
    <h3>Growing the Business</h3>      ← h3 (another subsection)

  <h2>Our Values</h2>                  ← h2 (another major section)
    <h3>Quality Ingredients</h3>       ← h3 (subsection of Values)
    <h3>Community First</h3>           ← h3 (another subsection)

  <h2>Meet Our Team</h2>               ← h2 (another major section)
    <h3>Kitchen Staff</h3>             ← h3 (subsection of Team)
      <h4>Chef Marco</h4>              ← h4 (detail within Kitchen)
      <h4>Sous Chef Anna</h4>          ← h4 (another detail)
    <h3>Front of House</h3>            ← h3 (another subsection)
      <h4>Manager Lisa</h4>            ← h4 (detail within Front)
</body>
```

**Outline View**:
```
h1: About Joe's Pizza
  h2: Our Story
    h3: The Early Years
    h3: Growing the Business
  h2: Our Values
    h3: Quality Ingredients
    h3: Community First
  h2: Meet Our Team
    h3: Kitchen Staff
      h4: Chef Marco
      h4: Sous Chef Anna
    h3: Front of House
      h4: Manager Lisa
```

✅ **Perfect! Descends one level at a time, never skips.**

---

### Example 2: Restaurant Website Homepage

```html
<body>
  <h1>Joe's Pizza - Brooklyn's Best Since 1985</h1>  ← ONE h1

  <h2>Welcome</h2>                                    ← h2 section

  <h2>Today's Specials</h2>                           ← h2 section
    <h3>Appetizer Special</h3>                        ← h3 subsection
    <h3>Pizza Special</h3>                            ← h3 subsection

  <h2>Hours & Location</h2>                           ← h2 section
    <h3>Hours</h3>                                    ← h3 subsection
    <h3>Location</h3>                                 ← h3 subsection

  <h2>Customer Reviews</h2>                           ← h2 section
</body>
```

✅ **Clean hierarchy, easy to navigate**

---

## ❌ WRONG Hierarchy Examples (What NOT to Do)

### Wrong Example 1: Multiple h1 Tags

```html
<h1>About Joe's Pizza</h1>     ← h1
<h1>Our Story</h1>             ← WRONG! Second h1
<h1>Our Values</h1>            ← WRONG! Third h1
```

**Problem**: Screen readers think there are THREE separate pages, not one page with sections.

**Fix**: Use ONE h1, then h2 for sections:
```html
<h1>About Joe's Pizza</h1>     ← ONE h1
<h2>Our Story</h2>             ← h2 for section
<h2>Our Values</h2>            ← h2 for section
```

---

### Wrong Example 2: Skipping Levels

```html
<h1>About Joe's Pizza</h1>     ← h1
<h4>Our Story</h4>             ← WRONG! Skipped h2 and h3
```

**Problem**: Screen reader users who navigate by heading level (press "2" to go to next h2) will skip over this h4.

**Fix**: Never skip levels:
```html
<h1>About Joe's Pizza</h1>     ← h1
<h2>Our Story</h2>             ← h2 (don't skip to h4)
```

---

### Wrong Example 3: Headings for Styling Only

```html
<h1>Main Page Title</h1>
<p>Some text</p>
<h5>This is just small text</h5>  ← WRONG! Using h5 for size
<p>More text</p>
```

**Problem**: h5 out of hierarchy, not describing structure—just used to make text smaller.

**Fix**: Use CSS for styling:
```html
<h1>Main Page Title</h1>
<p>Some text</p>
<p style="font-size: 14px; font-weight: bold;">This is styled text</p>
<p>More text</p>
```

---

### Wrong Example 4: Backwards Hierarchy

```html
<h3>Small heading</h3>         ← WRONG! Starting with h3
<h2>Bigger heading</h2>        ← WRONG! Going backwards
<h1>Biggest heading</h1>       ← WRONG! h1 should be first
```

**Problem**: Hierarchy goes backwards (small to big instead of big to small).

**Fix**: Start with h1, descend:
```html
<h1>Biggest heading</h1>       ← Start with h1
<h2>Bigger heading</h2>        ← Then h2
<h3>Small heading</h3>         ← Then h3
```

---

## 🧠 Memory Tricks

### Trick 1: Book Outline

Think of headings like outlining a book:
- **h1** = Book Title (one title for the whole book)
- **h2** = Chapter Titles (multiple chapters)
- **h3** = Section Titles (multiple sections per chapter)
- **h4** = Subsection Titles (details within sections)

You wouldn't write a book with three titles, or skip from title to subsection!

---

### Trick 2: Family Tree

```
Great-Grandparent (h1) ← ONE at the top
     │
     ├─ Grandparent (h2)
     │      │
     │      ├─ Parent (h3)
     │      │     │
     │      │     └─ Child (h4)
     │      │
     │      └─ Parent (h3)
     │            │
     │            └─ Child (h4)
     │
     └─ Grandparent (h2)
            │
            └─ Parent (h3)
```

Generations descend one level at a time. You can't skip generations!

---

### Trick 3: Military Ranks

```
General (h1)           ← ONE top commander
  │
  ├─ Colonel (h2)      ← Multiple colonels under general
  │    │
  │    └─ Captain (h3) ← Multiple captains under each colonel
  │         │
  │         └─ Sergeant (h4)
  │
  └─ Colonel (h2)
       │
       └─ Captain (h3)
```

Chain of command goes in order. Can't skip from General to Sergeant!

---

## 🎓 Heading Hierarchy Quiz

### Question 1:
How many `<h1>` tags should be on one HTML page?

**Answer**: ONE. The h1 is the main page title.

---

### Question 2:
Is this correct?
```html
<h1>Main Title</h1>
<h3>Section</h3>
```

**Answer**: ❌ NO. You skipped h2. Should be:
```html
<h1>Main Title</h1>
<h2>Section</h2>
```

---

### Question 3:
If you have `<h2>Our Menu</h2>` and want subsections for Breakfast, Lunch, Dinner, what heading level should you use?

**Answer**: `<h3>` (one level deeper than h2)

```html
<h2>Our Menu</h2>
  <h3>Breakfast</h3>
  <h3>Lunch</h3>
  <h3>Dinner</h3>
```

---

### Question 4:
Can you have multiple `<h2>` tags on one page?

**Answer**: ✅ YES! You can have multiple h2, h3, h4, h5, h6 tags. Only h1 must be ONE.

```html
<h1>About Us</h1>
<h2>Our Story</h2>      ← Multiple h2s OK
<h2>Our Team</h2>       ← Multiple h2s OK
<h2>Contact Us</h2>     ← Multiple h2s OK
```

---

### Question 5:
Is this correct?
```html
<h2>Section Title</h2>
<h3>Subsection</h3>
<h4>Detail</h4>
<h3>Another Subsection</h3>
```

**Answer**: ✅ YES! You can go back UP levels (h4 → h3 is fine). You just can't SKIP levels going down (h2 → h4).

---

## 🔍 How to Check Your Heading Hierarchy

### Method 1: Browser DevTools

1. Open your HTML page in browser
2. Right-click → Inspect
3. Look at Elements tab
4. Scan for h1, h2, h3, h4, h5, h6 tags
5. Verify:
   - Only ONE h1
   - No skipped levels
   - Logical progression

---

### Method 2: W3C Validator

1. Validate your HTML
2. Look for heading-related warnings:
   - "Consider using h1 element"
   - "Heading hierarchy"
3. Fix any violations

---

### Method 3: Screen Reader Test

1. Turn on NVDA (Windows) or VoiceOver (Mac)
2. Press H key repeatedly to jump by heading
3. Listen to heading announcements
4. Does the structure make sense by ear?

---

### Method 4: Visual Outline Test

1. Hide all content except headings
2. Read only the headings top to bottom
3. Does it create a logical table of contents?
4. Can you understand page structure from headings alone?

---

## 💡 Pro Tips

1. **Write headings first, content second**:
   - Outline your page with h1, h2, h3 tags
   - Then fill in paragraphs and images

2. **Every `<section>` needs a heading**:
   - If you use `<section>`, add an h2-h6 heading inside it
   - Helps screen readers announce section topics

3. **Don't use headings for styling**:
   - Use CSS to change font size/color
   - Headings = structure, CSS = appearance

4. **Test with keyboard navigation**:
   - Can you jump to major sections easily?
   - Proper headings make keyboard navigation smooth

5. **When in doubt, check the outline**:
   - h1 → h2 → h3 → h4 → h5 → h6
   - Never skip, always descend one level at a time

---

## 🤖 AI Prompt for Heading Help

Ask chatPCC:

**"Check my heading hierarchy for errors:**
```html
[paste your HTML with headings here]
```
**Are there any skipped levels or multiple h1 tags?"**

---

## 📐 Quick Reference

| Rule | Description | Example |
|------|-------------|---------|
| **ONE h1** | Only one main title per page | `<h1>About Us</h1>` |
| **Don't Skip** | h1 → h2 → h3, not h1 → h4 | ✅ h2 after h1<br>❌ h4 after h1 |
| **Can Go Up** | h4 → h3 is OK (back to previous level) | ✅ h3 after h4 |
| **Multiple Lower** | Can have many h2, h3, h4, h5, h6 | ✅ Five h2 sections |
| **Structure, Not Style** | Use CSS for size, not heading level | Use `font-size` CSS |

---

**Hang this diagram on the wall and reference it constantly while coding!**

---

**Document Version**: 1.0
**Created**: 2025-11-07
**Day**: 6 - Heading Hierarchy Visual
