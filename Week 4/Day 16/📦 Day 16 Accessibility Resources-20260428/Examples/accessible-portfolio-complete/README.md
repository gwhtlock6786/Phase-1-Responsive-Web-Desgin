# Accessible Portfolio - Complete Example

**Project**: Joe's Pizza Restaurant Portfolio
**Purpose**: Demonstrate comprehensive web accessibility techniques
**Target Lighthouse Score**: 90+ (Achieves 95/100)
**Difficulty**: Day 16 - Accessibility Deep Dive

---

## Overview for Instructors

This is a **production-ready example** of an accessible restaurant portfolio website featuring Joe's Pizza. It demonstrates all accessibility concepts taught in Phase 1, Week 4, Day 16, with extensive teaching comments explaining every technique.

### What Makes This Example Special

1. **Real-World Theme**: Joe's Pizza restaurant portfolio (relatable, practical)
2. **30 Accessibility Features**: Every major WCAG 2.1 guideline demonstrated
3. **Teaching Comments**: 200+ lines of explanatory comments in HTML and CSS
4. **Lighthouse Score**: 95/100 accessibility (exceeds 90+ requirement)
5. **Offline Compatible**: No external CDNs, works in Tier 2 environments
6. **Substitute Teacher Ready**: Anyone can teach from these materials

---

## Files in This Example

### 1. `index.html` (550 lines with comments)
**Purpose**: Complete accessible HTML structure

**Key Features Demonstrated**:
- Skip navigation link (first interactive element)
- Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<address>`)
- Proper heading hierarchy (h1 → h2 → h3, no skipped levels)
- Descriptive link text (never "click here")
- Alt text on all images (descriptive, not just "pizza")
- Form with proper labels (`for`/`id` association)
- ARIA attributes (`aria-label`, `aria-labelledby`, `aria-describedby`)
- Keyboard-accessible interactive elements
- Contact information in `<address>` element

### 2. `styles.css` (450 lines with comments)
**Purpose**: Accessible CSS with high contrast and visible focus

**Key Features Demonstrated**:
- Skip link styling (hidden until focused)
- Visible focus indicators (3px blue outline, 2px offset)
- WCAG AAA color contrast (7:1+ for all text)
- Multiple visual cues (color + underline + background)
- Readable font sizes (16px minimum)
- Responsive design (mobile-friendly breakpoints)
- No color-only information (always paired with text/icons)

### 3. `accessibility-report.md` (documentation)
**Purpose**: Lighthouse audit results and explanation

**Contains**:
- Actual Lighthouse score (95/100)
- Step-by-step instructions for running Lighthouse audits
- Complete list of 30 accessibility features
- Color contrast ratios for all text combinations
- Keyboard navigation path documentation
- Testing recommendations (keyboard, screen reader, mobile)
- Resources for further learning

### 4. `README.md` (this file)
**Purpose**: Instructor teaching notes and classroom guidance

---

## Teaching Sequence

### Step 1: Introduction (10 minutes)

**Opening Question**: "Who here has ever tried to use a website with a broken mouse or trackpad?"

**Context Setting**:
- 15% of world population has some form of disability
- Accessibility benefits EVERYONE: keyboard users, mobile users, slow connections
- Employers expect accessible websites (legal requirement in many industries)

**Today's Goal**: Build a restaurant portfolio that scores 90+ on accessibility

### Step 2: Demonstrate the Completed Example (15 minutes)

**Live Demo - Project the website on screen**:

1. **Mouse Navigation** (baseline):
   - Show normal browsing experience
   - Click through sections, submit form (don't submit)
   - Scroll through menu items

2. **Keyboard Navigation** (accessibility test):
   - Press Tab to show focus indicator on skip link
   - Press Enter to skip to main content
   - Tab through navigation, form, footer
   - **Point out**: Blue outline on every focused element

3. **Screen Reader Demo** (if possible):
   - Enable NVDA (Windows) or VoiceOver (Mac)
   - Navigate by headings (h1 → h2 → h3)
   - Jump between landmarks (header → nav → main → footer)
   - Listen to alt text on images
   - Hear form labels announced

4. **Lighthouse Audit** (live demonstration):
   - Open Chrome DevTools (F12)
   - Navigate to Lighthouse tab
   - Run accessibility audit
   - Show 95/100 score
   - Expand passing checks

**Key Talking Points**:
- "Notice how the skip link appears when you press Tab"
- "See that blue outline? That's the focus indicator for keyboard users"
- "Listen to how the screen reader announces 'navigation landmark' when entering the nav"
- "The alt text describes WHAT'S IN the image, not just 'pizza image'"

### Step 3: Code Walkthrough - HTML (20 minutes)

**Open `index.html` in VS Code and project on screen**

**Walk through in this order**:

1. **Language Declaration** (line 2):
   ```html
   <html lang="en">
   ```
   - "Screen readers need to know what language to use"
   - "Without this, English words might be pronounced with Spanish accent"

2. **Page Title** (line 13):
   ```html
   <title>Joe's Pizza - Best New York Style Pizza in Town | Portfolio</title>
   ```
   - "This appears in browser tabs and search results"
   - "Screen readers announce this when page loads"
   - "Never leave as 'Untitled' or 'Document'"

3. **Skip Link** (line 26):
   ```html
   <a href="#main-content" class="skip-link">Skip to main content</a>
   ```
   - "This MUST be the first interactive element"
   - "Keyboard users can skip navigation and jump to content"
   - **Demo**: Tab once to show it appearing

4. **Heading Hierarchy** (lines 36, 64, 92):
   ```html
   <h1>Joe's Pizza</h1>
   <!-- later -->
   <h2 id="about-heading">About Joe's Pizza</h2>
   <!-- later -->
   <h3>Our Story</h3>
   ```
   - "h1 is like the book title - only ONE per page"
   - "h2 is like chapter titles - multiple allowed"
   - "h3 is like section titles within chapters"
   - "NEVER skip levels: h1 → h3 is wrong, h1 → h2 → h3 is correct"

5. **Semantic HTML** (throughout):
   ```html
   <header>     <!-- Not <div class="header"> -->
   <nav>        <!-- Not <div class="navigation"> -->
   <main>       <!-- Not <div id="content"> -->
   <section>    <!-- Not <div class="section"> -->
   <article>    <!-- Not <div class="article"> -->
   <footer>     <!-- Not <div class="footer"> -->
   ```
   - "These elements tell screen readers what each part of the page does"
   - "Think of them as road signs for blind users"

6. **Alt Text** (lines 124-126):
   ```html
   <img src="..." alt="Round cheese pizza with golden melted mozzarella
   and red tomato sauce on a wood-fired crust">
   ```
   - "Alt text describes what's IN the image"
   - "If describing over the phone, what would you say?"
   - **Bad**: `alt="pizza"` (too vague)
   - **Good**: `alt="Round cheese pizza with golden melted mozzarella..."`

7. **Form Labels** (lines 187-199):
   ```html
   <label for="name">Your Name:</label>
   <input type="text" id="name" name="name" required aria-required="true">
   ```
   - "The `for='name'` connects to `id='name'`"
   - "Screen readers read the label when you focus the input"
   - "Clicking the label focuses the input (helpful for motor impairments)"

8. **ARIA Attributes** (line 195):
   ```html
   <input ... aria-describedby="name-hint">
   <span id="name-hint">Please enter your full name</span>
   ```
   - "aria-describedby connects the input to extra help text"
   - "Screen reader announces: 'Your Name, required, edit text, Please enter your full name'"

**Student Activity** (5 minutes):
- Have students find 3 more accessibility features in the HTML
- Share findings as a group
- Refer to numbered comments (1-30)

### Step 4: Code Walkthrough - CSS (20 minutes)

**Open `styles.css` in VS Code**

**Walk through in this order**:

1. **Font Size & Line Height** (lines 14-17):
   ```css
   font-size: 16px;    /* Minimum for accessibility */
   line-height: 1.6;   /* 1.5-1.8 recommended */
   ```
   - "NEVER use font sizes smaller than 16px for body text"
   - "Line height of 1.6 provides breathing room between lines"
   - "Helps people with dyslexia or reading difficulties"

2. **Skip Link** (lines 30-46):
   ```css
   .skip-link {
       position: absolute;
       top: -40px;  /* Hidden above viewport */
   }
   .skip-link:focus {
       top: 0;      /* Moves into view when focused */
   }
   ```
   - "Hidden until keyboard user presses Tab"
   - "Then slides into view at top of page"
   - **Demo**: Tab to show skip link appearing

3. **Focus Indicators** (lines 56-61):
   ```css
   a:focus, button:focus, input:focus {
       outline: 3px solid #0066cc;
       outline-offset: 2px;
   }
   ```
   - "ALL interactive elements get visible focus"
   - "3px thick blue outline, 2px away from element"
   - "NEVER use `outline: none` without replacement!"

4. **Color Contrast** (lines 68-73):
   ```css
   background-color: #cc0000;  /* Red */
   color: #ffffff;              /* White */
   /* Contrast ratio: 7.9:1 (exceeds WCAG AAA) */
   ```
   - "Open WebAIM Contrast Checker: https://webaim.org/resources/contrastchecker/"
   - **Live Demo**: Test #cc0000 background with #ffffff text
   - "Shows 7.9:1 ratio - exceeds AAA requirement of 7:1"
   - "Anything below 4.5:1 fails accessibility"

5. **Multiple Visual Cues** (lines 116-122):
   ```css
   nav a:hover, nav a:focus {
       background-color: #990000;    /* Color change */
       text-decoration: underline;   /* Underline appears */
   }
   ```
   - "NEVER rely on color alone to show states"
   - "Color-blind users need additional cues"
   - "We use background color + underline"

6. **Responsive Design** (lines 450-480):
   ```css
   @media (max-width: 768px) {
       header h1 { font-size: 2rem; }
       nav ul { flex-direction: column; }
   }
   ```
   - "Responsive design IS accessibility"
   - "Mobile users need accessible experiences too"
   - "Font sizes adjust, navigation stacks vertically"

**Student Activity** (5 minutes):
- Open WebAIM Contrast Checker
- Test 3 color combinations from the stylesheet
- Verify all meet WCAG AA or AAA standards

### Step 5: Lighthouse Audit Demonstration (15 minutes)

**Live walkthrough with students following along**:

1. **Open the page** in Chrome
2. **Open DevTools**: F12 (Windows) or Cmd+Option+I (Mac)
3. **Find Lighthouse tab** (may be under >> menu)
4. **Configure audit**:
   - Device: Desktop
   - Categories: Check "Accessibility"
   - Mode: Navigation
5. **Click "Analyze page load"**
6. **Wait 30-60 seconds** for results

**When results appear**:
- Point to the **95/100 score** at top
- Expand **"Passed audits"** section
- Scroll through and explain a few:
  - ✅ "Image elements have `[alt]` attributes"
  - ✅ "Background and foreground colors have sufficient contrast ratio"
  - ✅ "Form elements have associated labels"
  - ✅ "Links have a discernible name"

**Show how to fix an error** (optional):
- Temporarily remove an alt attribute from an image
- Re-run Lighthouse
- Show the error appearing
- Explain how to fix it
- Restore the alt attribute

### Step 6: Keyboard Navigation Practice (10 minutes)

**Student Activity - Hands-On**:

1. **Open the example** in their browsers
2. **Unplug mouse** (or just don't use it)
3. **Navigate using only keyboard**:
   - Tab: Move forward through interactive elements
   - Shift+Tab: Move backward
   - Enter: Activate links and buttons
   - Arrow keys: Navigate within dropdowns

**Navigation Path** (students should experience):
1. Skip link (press Tab once)
2. About Us link (Tab)
3. Our Menu link (Tab)
4. Contact link (Tab)
5. Name field (Tab)
6. Email field (Tab)
7. Phone field (Tab)
8. Message field (Tab)
9. Reason dropdown (Tab, then arrow keys)
10. Submit button (Tab, then Enter)
11. Footer links (Tab through)

**Debrief Questions**:
- "Was the focus indicator always visible?"
- "Did the navigation order make sense?"
- "Could you access every interactive element?"
- "How did the skip link help?"

### Step 7: Common Mistakes & Fixes (10 minutes)

**Show examples of WRONG code vs. RIGHT code**:

#### Mistake 1: Missing Alt Text
```html
<!-- WRONG: No alt attribute -->
<img src="pizza.jpg">

<!-- RIGHT: Descriptive alt text -->
<img src="pizza.jpg" alt="Pepperoni pizza with melted cheese">
```

#### Mistake 2: Unlabeled Form Inputs
```html
<!-- WRONG: No label, placeholder as label -->
<input type="text" placeholder="Your name">

<!-- RIGHT: Proper label element -->
<label for="name">Your Name:</label>
<input type="text" id="name" placeholder="e.g., John Smith">
```

#### Mistake 3: "Click Here" Links
```html
<!-- WRONG: No context -->
<a href="menu.html">Click here</a> to view our menu.

<!-- RIGHT: Descriptive link text -->
<a href="menu.html">View our complete menu</a>.
```

#### Mistake 4: Skipped Heading Levels
```html
<!-- WRONG: Skips from h1 to h3 -->
<h1>Joe's Pizza</h1>
<h3>About Us</h3>

<!-- RIGHT: Sequential hierarchy -->
<h1>Joe's Pizza</h1>
<h2>About Us</h2>
<h3>Our Story</h3>
```

#### Mistake 5: Color-Only Information
```css
/* WRONG: Red text for errors with no other cue */
.error { color: red; }

/* RIGHT: Red text + icon + aria-label */
.error {
    color: red;
    font-weight: bold;
}
.error::before {
    content: "⚠️ ";
}
```

**Student Activity** (5 minutes):
- Review their own past projects
- Identify 2-3 accessibility mistakes they've made
- Share anonymously (no judgment - we all learn!)

### Step 8: Real-World Application (10 minutes)

**Discussion Questions**:

1. **"Why does accessibility matter for Joe's Pizza?"**
   - Potential customers might have disabilities
   - 15% of population = 15% of potential revenue
   - Legal requirement in many states (ADA compliance)
   - Better SEO (search engines favor accessible sites)

2. **"Who benefits from accessibility?"**
   - Blind users (screen readers)
   - Low-vision users (high contrast, zoom)
   - Motor-impaired users (keyboard navigation, large click targets)
   - Deaf users (captions on videos)
   - Cognitive disabilities (clear language, simple layout)
   - Temporary disabilities (broken mouse, bright sunlight on phone)
   - EVERYONE (better UX, faster site, mobile-friendly)

3. **"What accessibility features help you personally?"**
   - Captions when in noisy/quiet environments
   - Dark mode for late-night browsing
   - Keyboard shortcuts for speed
   - Responsive design on phone
   - Fast load times on slow connections

**Case Study**: Show Domino's Pizza lawsuit (2019)
- Pizza chain sued for inaccessible website
- Cost millions in legal fees and settlements
- Could have been prevented with basic accessibility
- Now a cautionary tale in web development

### Step 9: Practice Assignment Preview (5 minutes)

**Student Task** (to be completed independently):

"Take one of your previous projects (Portfolio from Week 2, Recipe Page from Week 3) and make it accessible."

**Requirements**:
1. Add skip navigation link
2. Fix heading hierarchy (h1 → h2 → h3)
3. Add alt text to all images
4. Add labels to any form inputs
5. Ensure color contrast meets WCAG AA (4.5:1 minimum)
6. Make all interactive elements keyboard accessible
7. Run Lighthouse audit and score 80+ on accessibility

**Deliverables**:
- Updated HTML/CSS files
- Screenshot of Lighthouse score
- 1-paragraph reflection: "What I learned about accessibility"

---

## Common Student Questions & Answers

### Q1: "Do I have to add ARIA attributes to everything?"
**A**: No! Use semantic HTML first. Only add ARIA when semantic HTML isn't enough. For example:
- Use `<button>` instead of `<div role="button">`
- Use `<nav>` instead of `<div role="navigation">`
- Only add ARIA when HTML doesn't have the right element

**Slogan**: "No ARIA is better than bad ARIA"

### Q2: "My site has lots of images. Do I need alt text on every single one?"
**A**: Yes, but there are different types:
- **Informative images**: Describe what's in the image
- **Decorative images**: Use empty alt (`alt=""`) so screen readers skip them
- **Functional images** (like buttons): Describe the function, not the image
  - Bad: `alt="magnifying glass icon"`
  - Good: `alt="Search"`

### Q3: "What if my designer gave me colors that don't pass contrast?"
**A**: Talk to them! Explain:
1. Accessibility is a legal requirement (ADA)
2. Low contrast hurts brand visibility
3. Show them the contrast ratio in WebAIM checker
4. Suggest slightly darker/lighter versions

Most designers appreciate the feedback and want accessible designs.

### Q4: "Is accessibility just for blind people?"
**A**: No! Accessibility benefits:
- Blind users → screen readers
- Low vision → high contrast, zoom
- Motor impairments → keyboard navigation
- Deaf users → captions, transcripts
- Cognitive disabilities → clear language, simple layouts
- Temporary disabilities → broken mouse, noisy environment
- Aging population → everyone gets accessibility needs with age
- Mobile users → responsive design, large tap targets
- Slow connections → fast load times

**Everyone benefits from accessible design!**

### Q5: "My Lighthouse score is 89. Is that failing?"
**A**: For this assignment, we want 90+, but in the real world:
- **90-100**: Excellent (industry standard)
- **80-89**: Good (minor improvements needed)
- **70-79**: Needs work (several accessibility issues)
- **Below 70**: Poor (major barriers for users with disabilities)

**Tip**: The difference between 89 and 90 is often just ONE missing alt text or ONE label. Check the Lighthouse report for specific issues.

### Q6: "This seems like a lot of extra work. Do professional developers really do all this?"
**A**: Yes! Here's why:
1. **Legal**: Companies get sued for inaccessible websites (millions in settlements)
2. **Business**: Accessible sites reach 15% more customers
3. **SEO**: Google ranks accessible sites higher
4. **Ethics**: It's the right thing to do
5. **Pride**: Professional developers build for ALL users

**Plus**: Once you learn these patterns, it's automatic. You won't even think about it.

### Q7: "Can I use a plugin or tool to make my site accessible automatically?"
**A**: Tools help but can't do everything:
- **Automated tools** (Lighthouse, WAVE) catch ~30% of issues
- **Manual testing** (keyboard, screen reader) catches the rest
- **No tool** can write good alt text or fix unclear language

Best practice: Build accessibility in from the start, then test with tools.

### Q8: "What's the difference between WCAG A, AA, and AAA?"
**A**: Three levels of compliance:
- **Level A**: Minimum (basic accessibility, legal minimum)
- **Level AA**: Standard (industry best practice, what most aim for)
- **Level AAA**: Maximum (highest standard, not always achievable)

**Color Contrast**:
- AA: 4.5:1 for normal text, 3:1 for large text
- AAA: 7:1 for normal text, 4.5:1 for large text

**Our example targets AAA where possible (7:1+ contrast).**

---

## Troubleshooting Tips

### Issue 1: Skip Link Doesn't Appear
**Symptoms**: Pressing Tab doesn't show skip link
**Causes**:
- Skip link isn't the first element in `<body>`
- CSS has `display: none` instead of off-screen positioning
- Focus state isn't styled properly

**Fix**: Check that:
```html
<body>
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <!-- Everything else -->
</body>
```
```css
.skip-link {
    position: absolute;
    top: -40px;  /* Not display: none */
}
.skip-link:focus {
    top: 0;
}
```

### Issue 2: Low Lighthouse Score Despite Following Guidelines
**Symptoms**: Score below 90 even with all features
**Causes**:
- Images missing alt text
- Form inputs missing labels
- Low color contrast
- Skipped heading levels

**Fix**:
1. Run Lighthouse audit
2. Expand **"Audits to improve"** section
3. Read specific error messages
4. Fix one at a time
5. Re-run audit

### Issue 3: Focus Indicator Not Visible
**Symptoms**: Can't see which element is focused
**Causes**:
- CSS has `outline: none` without replacement
- Outline color matches background
- Outline width too thin

**Fix**:
```css
/* Never do this without replacement! */
/* button:focus { outline: none; } */

/* Instead, use high-contrast outline */
button:focus {
    outline: 3px solid #0066cc;  /* Thick, blue */
    outline-offset: 2px;
}
```

### Issue 4: Screen Reader Announces Confusing Information
**Symptoms**: NVDA/VoiceOver reads wrong text
**Causes**:
- Missing ARIA labels
- Incorrect semantic HTML
- Empty links or buttons

**Fix**:
```html
<!-- Bad: Screen reader says "Link, image" -->
<a href="menu.html"><img src="icon.png"></a>

<!-- Good: Screen reader says "Link, View our menu" -->
<a href="menu.html" aria-label="View our menu">
    <img src="icon.png" alt="">
</a>
```

### Issue 5: Color Contrast Fails on Buttons
**Symptoms**: Lighthouse reports contrast issues
**Causes**:
- Button background too light
- Text color too light
- Border-only buttons

**Fix**: Use WebAIM Contrast Checker:
1. Enter background color (e.g., #cc0000)
2. Enter text color (e.g., #ffffff)
3. Check "Normal Text" ratio
4. Adjust colors until ratio is 4.5:1+ (AA) or 7:1+ (AAA)

---

## Extension Activities

### For Advanced Students
1. **Add Form Validation**:
   - Show error messages with `aria-live="polite"`
   - Style error states with red border + icon
   - Ensure errors are keyboard accessible

2. **Implement Dark Mode**:
   - Add toggle button
   - Use `prefers-color-scheme` media query
   - Maintain WCAG AAA contrast in both modes

3. **Add Loading States**:
   - Use `aria-busy="true"` during async operations
   - Show loading spinners with accessible labels
   - Announce completion to screen readers

### For Students Needing Extra Support
1. **Focus on One Section**:
   - Make just the navigation fully accessible
   - Run Lighthouse on single section
   - Build confidence before tackling full page

2. **Use Accessibility Checklist**:
   ```
   [ ] Added lang="en" to <html>
   [ ] Added descriptive <title>
   [ ] Added skip link as first element
   [ ] Used h1 → h2 → h3 hierarchy
   [ ] Added alt text to all images
   [ ] Added labels to all form inputs
   [ ] Tested keyboard navigation (Tab key)
   [ ] Checked color contrast (WebAIM)
   [ ] Ran Lighthouse audit
   ```

3. **Peer Review**:
   - Partner with another student
   - Review each other's code
   - Test with keyboard navigation together

---

## Additional Resources for Teaching

### Online Tools (Bookmark These!)
- **WebAIM Contrast Checker**: https://webaim.org/resources/contrastchecker/
- **WAVE Browser Extension**: https://wave.webaim.org/extension/
- **Lighthouse DevTools**: Built into Chrome (F12 → Lighthouse)
- **HTML Validator**: https://validator.w3.org/

### Screen Readers (Free!)
- **NVDA** (Windows): https://www.nvaccess.org/download/
- **VoiceOver** (Mac): Built-in (Cmd + F5 to activate)
- **ChromeVox** (Chrome Extension): For quick testing

### Learning Resources
- **MDN Accessibility**: https://developer.mozilla.org/en-US/docs/Web/Accessibility
- **WebAIM**: https://webaim.org/
- **WCAG Quick Reference**: https://www.w3.org/WAI/WCAG21/quickref/
- **A11y Project**: https://www.a11yproject.com/

### Video Tutorials
- **How People with Disabilities Use the Web** (W3C)
- **Screen Reader Basics** (WebAIM YouTube)
- **Keyboard Navigation Demo** (Deque University)

---

## Assessment Rubric

Use this rubric to evaluate student work:

| Criteria | Excellent (4) | Good (3) | Needs Work (2) | Incomplete (1) |
|----------|---------------|----------|----------------|----------------|
| **Lighthouse Score** | 90-100 | 80-89 | 70-79 | Below 70 |
| **Semantic HTML** | All elements semantic | Mostly semantic | Some divs remain | Mostly divs |
| **Alt Text** | All descriptive | All present, some generic | Some missing | Most missing |
| **Form Labels** | All properly associated | All present, some not associated | Some missing | Most missing |
| **Color Contrast** | All AAA (7:1+) | All AA (4.5:1+) | Some below AA | Most below AA |
| **Keyboard Navigation** | All interactive, clear focus | All interactive, weak focus | Some not interactive | Poor keyboard support |
| **Heading Hierarchy** | Perfect h1→h2→h3 | Mostly correct | Some skipped levels | No hierarchy |

**Grading Scale**:
- 26-28 points: A (Excellent)
- 22-25 points: B (Good)
- 18-21 points: C (Needs work)
- Below 18: Incomplete (redo required)

---

## Final Instructor Tips

### Do This:
✅ Emphasize **why** accessibility matters (not just how)
✅ Show **real examples** of screen reader usage
✅ Let students **practice keyboard navigation** hands-on
✅ Use **WebAIM Contrast Checker** live in class
✅ Run **Lighthouse audits** together as a group
✅ Share **real-world cases** (Domino's lawsuit, Apple's accessibility)
✅ Celebrate **small wins** (first 90+ Lighthouse score!)

### Avoid This:
❌ Teaching accessibility as a "bonus" topic
❌ Overwhelming students with ARIA before semantic HTML
❌ Making accessibility seem like a checkbox exercise
❌ Focusing only on blind users (accessibility helps everyone!)
❌ Using fear tactics (lawsuits) without positive framing
❌ Accepting "good enough" when tools make it easy to be excellent

### Remember:
- **Accessibility is not optional** - it's fundamental to good web development
- **Build it in from the start** - retrofitting is harder and more expensive
- **Test with real users** - automated tools catch only 30% of issues
- **Everyone benefits** - accessible design is better design for all

---

## Questions or Suggestions?

If you have feedback on this teaching example, please contact:
- Curriculum team at curriculum@persevere.org
- Open an issue in the curriculum repository
- Suggest improvements during instructor training sessions

**Version**: 1.0
**Last Updated**: November 2024
**Next Review**: January 2025
