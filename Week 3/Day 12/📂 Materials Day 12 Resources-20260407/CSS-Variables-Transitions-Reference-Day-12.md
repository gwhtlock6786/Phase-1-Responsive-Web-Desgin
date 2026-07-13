# CSS Variables & Transitions Reference - Day 12

**Quick Reference Guide for Advanced CSS Styling**

This is your go-to reference for CSS custom properties (variables), transitions, transforms, and animations. Keep this handy while coding!

---

## CSS Custom Properties (Variables)

### What Are CSS Variables?

CSS variables let you store values (colors, sizes, fonts) in ONE place and reuse them throughout your entire stylesheet. Change the value once, and every place using that variable updates automatically.

**Think of it like**: A restaurant's recipe book. Instead of every cook remembering the exact ingredients, they all reference the same recipe. Update the recipe once, and everyone automatically uses the new version.

### Syntax

```css
/* Step 1: DEFINE variables in :root */
:root {
  --variable-name: value;
}

/* Step 2: USE variables with var() */
.element {
  property: var(--variable-name);
}
```

### Complete Example

```css
/* Define your color scheme at the top */
:root {
  /* Colors */
  --primary-color: #FF6B35;      /* Orange */
  --secondary-color: #2ECC71;    /* Green */
  --text-dark: #2C3E50;          /* Dark gray */
  --text-light: #ECF0F1;         /* Light gray */
  --background: #FFFFFF;         /* White */

  /* Spacing */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;

  /* Fonts */
  --font-main: 'Arial', sans-serif;
  --font-heading: 'Georgia', serif;
}

/* Now use those variables everywhere */
header {
  background-color: var(--primary-color);
  padding: var(--space-lg);
  font-family: var(--font-heading);
  color: var(--text-light);
}

.button {
  background: var(--secondary-color);
  color: var(--text-light);
  padding: var(--space-sm) var(--space-md);
  font-family: var(--font-main);
}

.card {
  background: var(--background);
  color: var(--text-dark);
  border: 2px solid var(--primary-color);
  padding: var(--space-md);
}
```

### When to Use CSS Variables

✅ **Use variables for:**
- Colors (brand colors, backgrounds, text)
- Spacing (padding, margins, gaps)
- Font families
- Border radius values
- Shadow values
- Anything you use multiple times

❌ **Don't use variables for:**
- One-off values you'll never reuse
- Positioning values (top, left) that are unique to each element

### Common Mistakes

**❌ WRONG - Forgetting double dashes**
```css
:root {
  main-color: blue;  /* Missing -- */
}
```

**✅ CORRECT**
```css
:root {
  --main-color: blue;
}
```

---

**❌ WRONG - Not using var()**
```css
.button {
  background: --main-color;  /* Missing var() wrapper */
}
```

**✅ CORRECT**
```css
.button {
  background: var(--main-color);
}
```

---

**❌ WRONG - Variables in specific selectors**
```css
.header {
  --main-color: blue;  /* Only works inside .header */
}
```

**✅ CORRECT**
```css
:root {
  --main-color: blue;  /* Works everywhere */
}
```

### Service Industry Example

**Restaurant Website Theme**
```css
:root {
  /* Brand colors */
  --restaurant-red: #C41E3A;
  --warm-beige: #F5E6D3;
  --dark-brown: #3E2723;

  /* Spacing based on menu card design */
  --menu-gap: 24px;
  --card-padding: 20px;

  /* Typography */
  --menu-font: 'Playfair Display', serif;
  --body-font: 'Open Sans', sans-serif;
}

/* Now easily apply consistent theme */
.menu-section {
  background: var(--warm-beige);
  padding: var(--card-padding);
  font-family: var(--body-font);
}

.menu-item-title {
  color: var(--restaurant-red);
  font-family: var(--menu-font);
}

.order-button {
  background: var(--restaurant-red);
  padding: var(--card-padding);
  color: var(--warm-beige);
}
```

**Why this matters**: When the restaurant rebrands and changes their signature red color, you change **ONE line** instead of hunting through hundreds of lines of CSS.

---

## CSS Transitions

### What Are Transitions?

Transitions create **smooth changes** between two states. Instead of instant changes (jarring), transitions animate from the old value to the new value over a specified time.

**Think of it like**: Restaurant lights being dimmed for dinner service. They don't flip from bright to dark instantly - they smoothly fade over several seconds. Transitions work the same way.

### Syntax

```css
/* Basic syntax */
transition: property duration timing-function delay;

/* Examples */
transition: all 0.3s ease;
transition: background-color 0.5s ease-in-out;
transition: transform 0.3s ease, opacity 0.2s ease;
```

### Properties Explained

**property**: What to animate
- `all` - animate ALL changing properties
- `background-color` - only animate background color
- `transform` - only animate transforms
- Multiple: `transform, opacity, box-shadow`

**duration**: How long the transition takes
- `0.3s` = 0.3 seconds (most common for UI)
- `1s` = 1 second
- `500ms` = 500 milliseconds (same as 0.5s)

**timing-function**: How the animation progresses
- `ease` - slow start, fast middle, slow end (DEFAULT, feels natural)
- `linear` - constant speed throughout
- `ease-in` - slow start, fast end
- `ease-out` - fast start, slow end
- `ease-in-out` - slow both ends

**delay** (optional): Wait before starting
- `0.1s` - wait 0.1 seconds before animating
- Usually omitted (starts immediately)

### Complete Example

```css
/* Step 1: Put transition on BASE element (not :hover!) */
.menu-button {
  background-color: #FF6B35;
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;

  /* This makes ALL property changes smooth */
  transition: all 0.3s ease;
}

/* Step 2: Define the :hover state */
.menu-button:hover {
  background-color: #2ECC71;      /* Color changes smoothly */
  transform: translateY(-2px);    /* Moves up smoothly */
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);  /* Shadow appears smoothly */
}
```

### When to Use Transitions

✅ **Good for:**
- Hover effects (buttons, links, cards)
- Focus states (form inputs)
- Simple A-to-B changes
- Interactive feedback

❌ **Not good for:**
- Complex multi-step animations (use @keyframes instead)
- Animations that repeat continuously (use @keyframes)
- Animations triggered by page load (use @keyframes)

### Common Mistakes

**❌ WRONG - Transition on :hover state**
```css
.button:hover {
  transition: all 0.3s ease;  /* DON'T PUT IT HERE! */
  background: blue;
}
/* Result: Only transitions when hovering, snaps back instantly */
```

**✅ CORRECT - Transition on base element**
```css
.button {
  transition: all 0.3s ease;  /* PUT IT HERE! */
  background: gray;
}
.button:hover {
  background: blue;
}
/* Result: Smoothly transitions both directions */
```

### Timing Durations Guide

| Duration | Feel | Use For |
|----------|------|---------|
| 0.1s - 0.2s | Very fast, subtle | Micro-interactions, color changes |
| 0.3s - 0.4s | Standard, noticeable | Most hover effects, buttons, cards |
| 0.5s - 0.8s | Slower, deliberate | Larger movements, modal appearances |
| 1s+ | Very slow | Loading states, major transitions |

**Most UI transitions**: Use 0.3s as your default. Adjust from there.

### Service Industry Example

**Restaurant Menu Card Hover Effect**
```css
.menu-card {
  background: white;
  border: 2px solid #E0E0E0;
  padding: 20px;
  border-radius: 12px;

  /* Smooth transitions for interactive feel */
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}

.menu-card:hover {
  transform: translateY(-8px) scale(1.02);  /* Lift up and grow slightly */
  box-shadow: 0 12px 24px rgba(0,0,0,0.15); /* Shadow appears */
  border-color: #C41E3A;                     /* Border changes to brand color */
}

.price {
  color: #2C3E50;
  font-size: 1.5rem;
  font-weight: bold;
  transition: color 0.3s ease;
}

.menu-card:hover .price {
  color: #C41E3A;  /* Price changes to red on card hover */
}
```

**Why this matters**: Customers hover over menu items to explore. Smooth lift-up + shadow makes it clear "this is clickable" without jarring instant changes. Builds trust in the website.

---

## Quick Transition Recipes

**Button Hover Effect**
```css
.btn {
  transition: all 0.3s ease;
}
.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.15);
}
```

**Link Color Change**
```css
a {
  color: #2C3E50;
  transition: color 0.2s ease;
}
a:hover {
  color: #FF6B35;
}
```

**Card Grow Effect**
```css
.card {
  transition: transform 0.3s ease;
}
.card:hover {
  transform: scale(1.05);
}
```

**Image Zoom on Hover**
```css
.image-container {
  overflow: hidden;  /* Hides overflow */
}
.image-container img {
  transition: transform 0.4s ease;
}
.image-container:hover img {
  transform: scale(1.1);  /* Zooms image 10% */
}
```

---

## Performance Tips

### Fast Properties (Animate These)
✅ `transform` (translate, scale, rotate)
✅ `opacity`
✅ `filter`

These use GPU acceleration - smooth 60fps animations.

### Slow Properties (Avoid Animating)
❌ `width`, `height`
❌ `top`, `left`, `right`, `bottom`
❌ `margin`, `padding`

These cause layout recalculation - janky animations.

**Use `transform` instead:**
```css
/* ❌ SLOW - changes layout */
.element:hover {
  width: 120%;
}

/* ✅ FAST - uses transform */
.element:hover {
  transform: scale(1.2);
}
```

---

## Debugging Transitions

**Transition not working? Check:**
1. ✅ Is `transition` on the **base element** (not :hover)?
2. ✅ Did you save the CSS file?
3. ✅ Is the property name spelled correctly?
4. ✅ Are you actually changing a property in :hover state?
5. ✅ Open DevTools - is the transition property being applied?

**Transition too fast/slow?**
- Adjust the duration: `0.3s` → `0.5s` (slower) or `0.1s` (faster)
- Test by hovering repeatedly until it feels right

**Transition feels robotic?**
- Change `linear` to `ease` for more natural motion
- Try `ease-out` for snappy feel, `ease-in-out` for smooth feel

---

## Print This Page!

Keep this reference next to your computer while coding. You'll refer to it constantly when adding animations to your projects.

**Most Important Takeaways:**
1. CSS variables go in `:root` at the top
2. Use variables with `var(--variable-name)`
3. Transitions go on the BASE element, not :hover
4. Use `0.3s ease` as your default transition timing
5. Animate `transform` and `opacity` for best performance

---

**Document Version**: 1.0
**Phase**: 1 - Digital Foundations
**Week**: 3
**Day**: 12
**Tier**: 2 (Limited Internet, Local Infrastructure)
