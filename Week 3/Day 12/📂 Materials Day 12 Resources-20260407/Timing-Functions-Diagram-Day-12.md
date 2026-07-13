# CSS Timing Functions Diagram - Day 12

**Visual Guide to Animation Timing**

Understanding timing functions is the secret to making animations feel natural vs robotic. This one-page visual guide shows you exactly how each timing function behaves.

---

## What Are Timing Functions?

**Timing functions** control the SPEED of an animation as it progresses from 0% to 100%. They determine whether the animation moves at constant speed, accelerates, decelerates, or some combination.

**Think of it like**: Different ways a restaurant door opens and closes.

---

## The 5 Main Timing Functions (Visualized)

### 1. linear (Constant Speed)

```
Speed Graph:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━→
0%                              100%
└──────── Same speed ────────────┘

Motion:  ● ─→ ● ─→ ● ─→ ● ─→ ● ─→ ●
         Equal distance each frame
```

**CSS**: `transition: all 0.5s linear;`

**Feels Like**: Automatic grocery store doors (constant speed)

**Use For**:
✅ Loading spinners (continuous rotation)
✅ Progress bars moving
✅ Mechanical movements

**Don't Use For**:
❌ UI interactions (feels robotic)
❌ Natural movements

**Restaurant Example**: Conveyor belt sushi - constant speed, never speeds up or slows down

---

### 2. ease (Default - Natural Motion)

```
Speed Graph:
    ┌─────────────────┐
   ╱                   ╲
  ╱                     ╲
─╯                       ╰─────────→
0%                              100%
slow    fast middle          slow

Motion:  ● ──→ ●──→●─→●──→● ───→ ●
         Accelerates then decelerates
```

**CSS**: `transition: all 0.5s ease;` (or just `0.5s` - ease is default)

**Feels Like**: Swinging kitchen door with spring (slow start and end)

**Use For**:
✅ Most UI animations (default choice!)
✅ Hover effects
✅ Card movements
✅ When you're not sure, use this

**Restaurant Example**: Swinging kitchen door - starts slow, swings fast in middle, slows before stopping

---

### 3. ease-in (Slow Start, Fast End)

```
Speed Graph:
                        ┌────────
                    ┌──╯
                ┌──╯
            ┌──╯
        ┌──╯
────┌──╯
0%                              100%
slow   accelerating          fast!

Motion:  ● ───→ ● ──→ ●─→●→●→●
         Gradually speeds up
```

**CSS**: `transition: all 0.5s ease-in;`

**Feels Like**: Heavy freezer door opening (starts slow, builds momentum)

**Use For**:
✅ Elements exiting screen
✅ Dropdown menus opening
✅ Modals/dialogs closing

**Restaurant Example**: Pushing open a heavy walk-in freezer door - hard to start moving, but once it gets going it swings fast

---

### 4. ease-out (Fast Start, Slow End)

```
Speed Graph:
────────┐
         ╲
          ╲
           ╲
            ╲
             ╲
              ╰──────────────────→
0%                              100%
fast!   decelerating          slow

Motion:  ●→●→●→● ─→ ● ──→ ● ───→ ●
         Gradually slows down
```

**CSS**: `transition: all 0.5s ease-out;`

**Feels Like**: Restaurant front door with hydraulic closer (opens fast, slows before stopping)

**Use For**:
✅ Elements entering screen (most common for UI!)
✅ Buttons on hover
✅ Dropdowns appearing
✅ Snappy, responsive feel

**Restaurant Example**: Front door with automatic closer - you push it fast, but the hydraulic makes it slow down gently before closing

---

### 5. ease-in-out (Slow Both Ends)

```
Speed Graph:
       ┌───────────────┐
      ╱                 ╲
     ╱                   ╲
────╯                     ╰────────→
0%                              100%
slow    accelerates    decelerates  slow

Motion:  ● ──→ ●─→●→●─→● ──→ ●
         Smooth start AND smooth stop
```

**CSS**: `transition: all 0.5s ease-in-out;`

**Feels Like**: Hotel revolving door (slow start, smooth middle, slow stop)

**Use For**:
✅ Smooth, graceful movements
✅ Large content transitions
✅ Carousels/sliders
✅ Polished, elegant feel

**Restaurant Example**: Revolving door at fancy hotel - starts slowly, smoothly accelerates through middle, gently decelerates to stop

---

## Quick Comparison Table

| Timing Function | Start Speed | Middle Speed | End Speed | Best Use |
|----------------|-------------|--------------|-----------|----------|
| **linear** | Constant | Constant | Constant | Spinners, mechanical |
| **ease** | Slow | Fast | Slow | Most UI (default) |
| **ease-in** | Very Slow | Medium | Fast | Exits, closing |
| **ease-out** | Fast | Medium | Slow | Entrances, opening |
| **ease-in-out** | Slow | Fast | Slow | Smooth, polished |

---

## Visual Speed Comparison (Same Duration)

**All animations take 1 second, but FEEL different:**

```
linear:      ●━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━→●
             Even pace throughout

ease:        ●────▓▓▓▓████████▓▓▓▓────→●
             Slow  Fast middle  Slow

ease-in:     ●─────────────────▓▓▓███████→●
             Gradually accelerates

ease-out:    ●███████▓▓▓─────────────────→●
             Gradually decelerates

ease-in-out: ●────▓▓██████████▓▓────→●
             Smooth both ends
```

---

## When to Use Each One (Decision Helper)

```
Start here ↓

Is it a loading spinner or continuous animation?
├─ YES → Use linear
│
└─ NO → Continue ↓

Does the element enter the screen?
├─ YES → Use ease-out (fast start, slow stop)
│        Examples: Dropdown opens, modal appears
│
└─ NO → Continue ↓

Does the element exit the screen?
├─ YES → Use ease-in (slow start, fast exit)
│        Examples: Modal closes, menu collapses
│
└─ NO → Continue ↓

Do you want a very smooth, polished feel?
├─ YES → Use ease-in-out
│        Examples: Carousel slides, large movements
│
└─ NO → Use ease (the safe default!)
         Examples: Buttons, links, most hover effects
```

---

## Real Code Examples

### Button Hover (Use ease-out - snappy!)
```css
.button {
  transition: all 0.3s ease-out;
}
.button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);
}
```
**Why ease-out?** Button responds quickly (fast start) but settles gently (slow stop). Feels responsive and polished.

---

### Loading Spinner (Use linear - constant)
```css
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.spinner {
  animation: spin 1s linear infinite;
}
```
**Why linear?** Spinners should rotate at constant speed, not speed up/slow down.

---

### Content Fade In (Use ease - natural)
```css
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.content {
  animation: fadeIn 1s ease;
}
```
**Why ease?** Natural motion - content accelerates into view then settles. Default choice works great.

---

### Modal Opening (Use ease-out - quick response)
```css
.modal {
  transition: transform 0.3s ease-out, opacity 0.3s ease-out;
}
.modal.open {
  transform: scale(1);
  opacity: 1;
}
```
**Why ease-out?** Modal appears quickly (user just clicked), then gently settles. Feels snappy and responsive.

---

### Carousel Slide (Use ease-in-out - smooth)
```css
.carousel-item {
  transition: transform 0.6s ease-in-out;
}
```
**Why ease-in-out?** Large content movement needs smooth start and smooth stop. Feels polished and professional.

---

## Advanced: cubic-bezier() (Custom Timing)

**For advanced users:** You can create custom timing curves with `cubic-bezier(x1, y1, x2, y2)`.

**Common presets:**
```css
/* These are equivalent: */
ease        = cubic-bezier(0.25, 0.1, 0.25, 1.0)
ease-in     = cubic-bezier(0.42, 0, 1.0, 1.0)
ease-out    = cubic-bezier(0, 0, 0.58, 1.0)
ease-in-out = cubic-bezier(0.42, 0, 0.58, 1.0)
linear      = cubic-bezier(0, 0, 1.0, 1.0)
```

**Don't worry about this yet!** The 5 standard timing functions cover 99% of use cases.

---

## Practice Exercise

**Match the timing function to the scenario:**

1. Loading spinner that rotates continuously
2. Button that lifts up on hover
3. Modal dialog that appears when clicked
4. Image carousel that slides smoothly
5. Menu that collapses upward when closed

**Answers:**
1. **linear** - Constant rotation speed
2. **ease-out** - Quick response, gentle settle
3. **ease-out** - Quick appearance, gentle settle
4. **ease-in-out** - Smooth both directions
5. **ease-in** - Starts slow, exits fast

---

## Most Important Takeaways

**Default to these:**
- ✅ `ease-out` for most UI interactions (buttons, cards, hover effects)
- ✅ `linear` for continuous animations (spinners, progress bars)
- ✅ `ease` when you're not sure (safe default)

**Avoid these common mistakes:**
- ❌ Using `linear` for buttons (feels robotic)
- ❌ Using `ease-in` for elements appearing (feels slow to respond)
- ❌ Overthinking it - `ease-out` works for 80% of UI

**Pro tip:** When in doubt, try `ease-out` with 0.3s duration. It feels snappy and responsive for most interactive elements.

---

**Print this page and keep it next to your computer!**

Refer to it when adding transitions and animations. The visual speed comparisons and restaurant analogies will help you choose the right timing function every time.

---

**Document Version**: 1.0
**Phase**: 1 - Digital Foundations
**Week**: 3
**Day**: 12
**Tier**: 2 (Limited Internet, Local Infrastructure)
