# Code Documentation Best Practices

## Why Documentation Matters

Good code documentation is like leaving notes for your future self and other developers. It explains **why** you made certain decisions, not just **what** the code does.

**Real-world benefits:**
- Employers can understand your thinking process
- Team members can work with your code
- You remember your decisions when you return to code months later
- Makes debugging and maintenance much easier

---

## When to Comment (Do These ✅)

### 1. Major Sections
Break your code into logical sections with clear headers.

**HTML Example:**
```html
<!--
  ===================================================
  HERO SECTION
  ===================================================
  Main introduction with call-to-action button
-->
<section class="hero">
  <!-- content here -->
</section>
```

**CSS Example:**
```css
/*
  ===================================================
  NAVIGATION STYLES
  ===================================================
  Sticky navigation with hover effects
*/
.nav {
  /* styles here */
}
```

### 2. Complex Logic or Non-Obvious Decisions
Explain **why** you chose a particular approach.

**Good Example:**
```html
<!-- Using grid instead of flexbox here because we need precise
     placement of items in both rows and columns -->
<div class="grid md:grid-cols-3 gap-4">
```

**Bad Example:**
```html
<!-- This is a div --> ❌ Too obvious!
<div class="grid">
```

### 3. Important Elements with Specific Purposes
Explain what role an element plays in the bigger picture.

**Good Example:**
```html
<!-- Contact form - connects to backend API when internet available.
     In offline mode, form data saved to local storage. -->
<form id="contact-form">
```

### 4. Accessibility Considerations
Document why you included accessibility features.

**Good Example:**
```html
<!-- Skip link allows keyboard users to jump directly to main content,
     bypassing repetitive navigation. Hidden visually but available
     to screen readers and keyboard navigation. -->
<a href="#main-content" class="skip-link">Skip to main content</a>
```

### 5. Browser Compatibility Notes
Flag features that might not work everywhere.

**CSS Example:**
```css
/* NOTE: Backdrop blur may not work in older browsers.
   Falls back gracefully to solid background color. */
header {
  backdrop-filter: blur(10px);
  background-color: rgba(255, 255, 255, 0.95); /* Fallback */
}
```

### 6. Future Improvements or Known Issues
Use standard comment tags for tracking work.

**Common Tags:**
- `TODO:` - Something you plan to add later
- `FIXME:` - Known bug that needs fixing
- `NOTE:` - Important information to remember
- `HACK:` - Temporary solution (explain why it's needed)

**Examples:**
```html
<!-- TODO: Replace placeholder images with real screenshots -->
<img src="https://via.placeholder.com/400x300" alt="Project screenshot">

<!-- FIXME: Form validation not working in offline mode -->
<form action="#" method="POST">

<!-- NOTE: This color matches the company brand guidelines -->
<div class="bg-blue-600">

<!-- HACK: Using inline style because Tailwind class not loading.
     Need to investigate build process. -->
<div style="margin-top: 20px;">
```

---

## When NOT to Comment (Avoid These ❌)

### 1. Obvious Code
Don't comment things that are self-explanatory.

**Bad Example:**
```html
<!-- Header tag --> ❌
<header>
  <!-- Navigation --> ❌
  <nav>
    <!-- Unordered list --> ❌
    <ul>
      <!-- List item --> ❌
      <li>Home</li>
    </ul>
  </nav>
</header>
```

**Better:** Just write semantic HTML without comments for simple structures.

### 2. Restating Code Without Explanation
Comments should add information, not repeat what's already visible.

**Bad Example:**
```css
/* Make text blue */ ❌
.text-primary {
  color: blue;
}
```

**Better Example:**
```css
/* Primary brand color - matches logo and marketing materials */
.text-primary {
  color: #2563eb;
}
```

### 3. Every Single Line
Over-commenting makes code harder to read, not easier.

**Bad Example:**
```html
<!-- Start of hero section --> ❌
<section class="hero">
  <!-- Hero title --> ❌
  <h1>Welcome</h1>
  <!-- Hero subtitle --> ❌
  <p>Full Stack Developer</p>
  <!-- Call to action button --> ❌
  <button>Contact Me</button>
<!-- End of hero section --> ❌
</section>
```

**Better Example:**
```html
<!-- Hero section with main introduction and CTA -->
<section class="hero">
  <h1>Welcome</h1>
  <p>Full Stack Developer</p>
  <button>Contact Me</button>
</section>
```

### 4. Commented-Out Code (Usually)
Delete old code instead of commenting it out. Git saves your history.

**Bad Example:**
```css
/* .old-header {
  background: red;
  padding: 10px;
} */ ❌ Delete this, don't comment it out

.new-header {
  background: blue;
  padding: 20px;
}
```

**Exception:** Temporarily comment out code while debugging, but remove before committing.

---

## Comment Style Guide

### HTML Comments
```html
<!-- Single-line comment for brief notes -->

<!--
  Multi-line comment for longer explanations
  that need more than one line to describe
-->

<!--
  ===========================================
  SECTION HEADER
  ===========================================
  Use equal signs for major section dividers
-->
```

### CSS Comments
```css
/* Single-line comment */

/*
  Multi-line comment for
  longer explanations
*/

/*
  ===================================================
  SECTION HEADER
  ===================================================
  Major section divider with equal signs
*/
```

---

## Professional Documentation Patterns

### 1. File Headers
Start important files with header comments.

**HTML File Header:**
```html
<!DOCTYPE html>
<!--
  PORTFOLIO WEBSITE - SARAH MARTINEZ
  Created: January 2025
  Purpose: Professional portfolio for full-stack developer position
  Technologies: HTML5, Tailwind CSS, Responsive Design
-->
<html lang="en">
```

**CSS File Header:**
```css
/*
  ===================================================
  PORTFOLIO CUSTOM STYLES
  ===================================================
  Author: Sarah Martinez
  Created: January 2025
  Description: Custom CSS enhancements beyond Tailwind
  Browser Support: Chrome, Firefox, Safari, Edge (latest)
  ===================================================
*/
```

### 2. Section Organization
Use consistent patterns for organizing code.

**Example:**
```html
<!--
  ===================================================
  PROJECTS SECTION
  ===================================================
  Grid layout of portfolio projects with:
  - Project screenshots
  - Descriptions
  - Technology tags
  - Links to live demos and code

  Responsive: 1 column (mobile) → 2 columns (tablet) → 3 columns (desktop)
-->
<section id="projects">
  <!-- Project cards here -->
</section>
```

### 3. Complex Selector Explanations
Document why you're using specific CSS selectors.

**Example:**
```css
/*
  Animated underline effect for navigation links.
  Using ::after pseudo-element to avoid extra HTML markup.
  Transition creates smooth grow-from-center animation.
*/
nav a::after {
  content: '';
  position: absolute;
  width: 0;
  transition: width 300ms ease-in-out;
}

nav a:hover::after {
  width: 100%;
}
```

---

## Documentation Checklist

Before submitting your code, verify:

- [ ] Every major section has a clear header comment
- [ ] Complex decisions are explained (why, not just what)
- [ ] Accessibility features are documented
- [ ] Browser compatibility notes where relevant
- [ ] No obvious/redundant comments
- [ ] No commented-out dead code
- [ ] TODOs/FIXMEs are clearly marked
- [ ] File header includes basic metadata
- [ ] Comments use proper syntax (HTML: `<!-- -->`, CSS: `/* */`)
- [ ] Multi-line comments are formatted consistently

---

## Real-World Example Comparison

### Poor Documentation
```html
<section class="py-16">
  <div class="container mx-auto px-4">
    <h2 class="text-4xl font-bold text-center mb-12">Projects</h2>
    <div class="grid md:grid-cols-3 gap-8">
      <!-- card -->
      <div class="bg-white rounded-lg shadow-lg">
        <!-- image -->
        <img src="project.jpg" alt="project">
        <!-- title -->
        <h3>Project Name</h3>
      </div>
    </div>
  </div>
</section>
```

### Professional Documentation
```html
<!--
  ===================================================
  PROJECTS SHOWCASE
  ===================================================
  Portfolio projects displayed in responsive grid.
  Each card includes screenshot, description, tech stack tags.

  Layout: Mobile (1 col) → Tablet (2 cols) → Desktop (3 cols)
-->
<section id="projects" class="py-16">
  <div class="container mx-auto px-4">
    <h2 class="text-4xl font-bold text-center mb-12">My Projects</h2>

    <!-- Responsive grid - adapts to screen size automatically -->
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

      <!-- Project Card - Shift Scheduler App -->
      <article class="bg-white rounded-lg shadow-lg hover:shadow-xl transition">
        <!-- Using article tag for semantic HTML - each project is standalone content -->

        <img
          src="shift-scheduler.jpg"
          alt="Screenshot of Shift Scheduler application showing weekly calendar"
          class="w-full h-48 object-cover"
        >

        <div class="p-6">
          <h3 class="text-2xl font-bold mb-2">Shift Scheduler</h3>
          <p class="text-gray-600">
            Employee scheduling app that reduces conflicts by 75%.
          </p>
        </div>
      </article>

    </div>
  </div>
</section>
```

---

## Key Takeaways

1. **Quality over Quantity:** A few well-placed comments are better than dozens of obvious ones
2. **Explain Why, Not What:** The code shows what; comments explain why
3. **Think About Others:** Write comments that help someone else understand your decisions
4. **Stay Professional:** Use consistent formatting and standard tags (TODO, FIXME, NOTE)
5. **Update Comments:** When you change code, update related comments

**Remember:** Good documentation shows employers you think beyond just making code work—you care about maintainability and collaboration.
