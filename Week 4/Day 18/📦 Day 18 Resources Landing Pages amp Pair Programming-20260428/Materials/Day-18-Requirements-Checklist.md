# Day 18 Landing Page Project - Requirements Checklist

**Student Names**: _________________ & _________________
**Date**: _____________
**Project Name**: _________________________________

---

## How to Use This Checklist

**BEFORE Submitting Your Project**:
1. Go through EVERY checkbox with your pair partner
2. Test each item in your browser
3. Check items off ONLY if they are 100% complete
4. If you have fewer than 24 checks (80%), FIX the missing items before submitting

**Why This Matters**:
- You need 24/30 total points to pass Day 18 (80%)
- Each unchecked box could cost you points
- This checklist matches exactly what instructors will grade
- Use this to grade yourself BEFORE instructor grades you

---

## Technical Requirements (6 items)

### HTML Structure
- [ ] **Complete HTML5 structure** with `<!DOCTYPE html>`, `<html>`, `<head>`, `<body>`
- [ ] **Semantic HTML elements** used: `<header>`, `<nav>`, `<section>`, `<footer>` (at least 4 of these)
- [ ] **Hero section** present with background image/gradient, headline, subheading, and CTA button
- [ ] **Services/products section** with 3+ cards (each card has heading and description)
- [ ] **Testimonials section** with 2+ testimonials (includes customer name and quote for each)
- [ ] **Contact form** with 4 required elements: name field, email field, message textarea, submit button

---

## Responsive Design (5 items)

### Layout & Scaling
- [ ] **Works on desktop** (1200px width) - Layout looks professional with proper spacing
- [ ] **Works on tablet** (768px width) - Layout adjusts appropriately, no awkward gaps or overlaps
- [ ] **Works on mobile** (375px width) - All content visible and readable, stacks vertically
- [ ] **No horizontal scrolling** at any screen size (test at 375px, 768px, 1200px)
- [ ] **Media queries present** in CSS (at least one `@media` rule for mobile or tablet)

**How to Test**:
- Open browser DevTools (F12)
- Click "Toggle Device Toolbar" icon
- Test at 1200px, 768px, and 375px widths
- Scroll entire page at each width - should see NO horizontal scrollbar

---

## Code Quality (5 items)

### CSS Organization & Standards
- [ ] **Separate CSS file** (not inline styles in HTML) linked with `<link>` tag in `<head>`
- [ ] **Organized CSS** with logical sections (reset/base, layout, components, responsive)
- [ ] **Consistent class naming** (descriptive names like `.hero-section`, `.cta-button`, not `.div1`, `.box2`)
- [ ] **Proper indentation** in both HTML and CSS (consistent 2 or 4 spaces, not random)
- [ ] **Professional folder structure** - At minimum: `index.html`, `css/` folder with `styles.css`, optional `images/` folder

**Quick Check**:
- Open your CSS file - Can you find sections quickly? (Good = organized, Bad = jumbled)
- Look at HTML - Are tags indented inside parent tags? (Good = yes, Bad = everything left-aligned)

---

## Accessibility (4 items)

### Form & Text Accessibility
- [ ] **Form labels** present using `<label>` elements (NOT just placeholder attributes)
- [ ] **Email validation** using `type="email"` on email input field
- [ ] **Required fields** marked with `required` attribute on name, email, and message fields
- [ ] **Readable text** on all backgrounds - Light text on dark backgrounds, or dark text on light backgrounds (test by squinting - can you still read it?)

**Quick Check**:
- Remove all placeholder attributes temporarily - Can you still tell what each form field is? (If yes, labels are correct)
- Try typing "test" in email field and submitting - Does browser show error? (If yes, validation works)

---

## Collaboration (5 items)

### Git & Teamwork
- [ ] **Both students have commits** in Git history (check with `git log` - both names should appear)
- [ ] **Both students committed multiple times** (each student has 3+ commits minimum)
- [ ] **Descriptive commit messages** like "Add hero section with CTA button" (NOT just "update" or "fix")
- [ ] **Both students switched roles** during development (both students drove AND navigated)
- [ ] **Both students engaged in problem-solving** when bugs occurred (didn't leave partner to debug alone)

**How to Check**:
```bash
# In your project folder, run:
git log --oneline
# You should see BOTH student names and clear messages

git shortlog -sn
# Should show commit count for both students (aim for 3+ each)
```

---

## Content (5 items)

### Completeness & Polish
- [ ] **Hero headline** is large (32px+), bold, and clearly visible
- [ ] **CTA button** has hover effect (color change, shadow, or transform on hover)
- [ ] **3+ service/product cards** with icons/images, headings, and 2-3 sentence descriptions
- [ ] **2+ testimonials** with customer names and realistic quotes (not lorem ipsum)
- [ ] **Form styling** is professional - fields have borders/padding, submit button looks like a button (not default browser style)

**Quick Check**:
- Show your landing page to someone else - Can they tell what you're offering? (If yes, content is clear)
- Hover over your CTA button - Does something happen? (If yes, hover effect works)

---

## FINAL CHECK

### Self-Assessment Score

**Total Checkboxes Marked**: _______ / 30

**Scoring Guide**:
- ✅ **27-30 checked** (90-100%): Exemplary work - Submit with confidence!
- ✅ **24-26 checked** (80-86%): Proficient work - You'll pass, but review unchecked items
- ⚠️ **21-23 checked** (70-76%): Developing work - FIX ISSUES BEFORE SUBMITTING (you'll fail with less than 24)
- ❌ **20 or fewer checked** (under 70%): Beginning work - DO NOT SUBMIT YET, get instructor help

### If You Have Less Than 24 Checks:

**STOP and FIX These First** (in order of importance):

**Priority 1 - Will Fail Without These**:
1. Missing hero section, services section, testimonials, OR form → Add immediately
2. Doesn't work on mobile (horizontal scrolling or layout broken) → Fix media queries
3. No Git commits from one student → Commit your work with descriptive messages
4. No CSS file (all inline styles) → Create `css/styles.css` and move styles there

**Priority 2 - Likely to Fail Without These**:
5. Only 1-2 service cards instead of 3+ → Add more cards
6. Only 1 testimonial instead of 2+ → Add another testimonial
7. Form missing name field, email field, message field, or button → Add missing fields
8. No labels on form fields → Add `<label>` elements

**Priority 3 - Will Lose Points**:
9. Poor text contrast (can't read text on background) → Change colors
10. No hover effect on CTA button → Add `:hover` styles in CSS
11. Not semantic HTML (all `<div>` tags) → Replace with `<section>`, `<header>`, `<footer>`, etc.
12. Messy code (no indentation or organization) → Clean up formatting

---

## Pre-Submission Final Steps

Before you click "Submit" in Moodle:

### 1. Live Testing (5 minutes)
- [ ] Open `index.html` in browser
- [ ] Test at desktop, tablet, mobile widths in DevTools
- [ ] Click all links (do they work?)
- [ ] Submit form (does validation work?)
- [ ] Hover over buttons (do hover effects work?)

### 2. Code Review (3 minutes)
- [ ] Open HTML file - Is it indented properly?
- [ ] Open CSS file - Can you find sections easily?
- [ ] Check Git log - Are both students represented?

### 3. Checklist Review (2 minutes)
- [ ] Count checked boxes: _______ / 30
- [ ] If less than 24, fix critical gaps now
- [ ] If 24+, proceed to submission

### 4. Submission (in Moodle)
- [ ] Zip your entire project folder (include index.html, css/, images/, .git/ folder)
- [ ] Upload to Moodle "Day 18 Landing Page Project" assignment
- [ ] Add comment with both student names and final checklist score
- [ ] Click "Submit"

---

## Common Mistakes Checklist

**Don't Make These Errors** (students often miss these):

### HTML Errors
- ❌ Using only `<div>` tags (no semantic HTML)
- ❌ Only 2 service cards instead of 3+
- ❌ Only 1 testimonial instead of 2+
- ❌ Missing required form fields (name, email, message, button must ALL be present)
- ❌ No closing tags (`</section>` missing)

### CSS Errors
- ❌ All styles inline (in HTML file) with no separate CSS file
- ❌ No media queries (not responsive)
- ❌ Light text on light background or dark text on dark background (can't read)
- ❌ No hover effect on CTA button
- ❌ Everything left-aligned with no indentation

### Responsive Errors
- ❌ Horizontal scrolling on mobile (content wider than screen)
- ❌ Text too small to read on mobile (body text under 16px)
- ❌ Layout doesn't change at all on mobile (looks like tiny desktop version)
- ❌ Images don't scale (super huge or cut off)

### Collaboration Errors
- ❌ All Git commits from one student (other student has zero)
- ❌ Commit messages like "asdf" or "commit" (not descriptive)
- ❌ Never switched roles (one student typed everything)

### Form Errors
- ❌ Using `placeholder` but no `<label>` tags
- ❌ Email field is `type="text"` instead of `type="email"` (no validation)
- ❌ No `required` attributes (form submits when empty)
- ❌ Form looks ugly (default browser styling with no custom CSS)

---

## Need Help?

**If You're Stuck** (after trying with your partner):

1. **Review lesson materials**:
   - Day 16: Responsive Design & Media Queries
   - Day 17: Forms & Semantic HTML
   - Day 18: Pair Programming Guide

2. **Ask Ollama AI** (use your pair programming skills):
   - "How do I make this section responsive on mobile?"
   - "Why isn't my form validation working?"
   - "How do I add a hover effect to a button?"

3. **Ask instructor** (only after trying steps 1-2):
   - Show them this checklist with your specific unchecked items
   - Explain what you've already tried

**DON'T**:
- Submit incomplete work hoping for partial credit (you need 80% to pass)
- Guess and check randomly (use systematic debugging)
- Let one student fix everything alone (you're graded on collaboration too)

---

## Post-Submission Reflection

**After Submitting** (optional but helpful):

What went well in this project?


What was challenging?


What would you do differently next time?


How effective was your pair programming collaboration?


---

**Remember**: This checklist is your friend! Use it to ensure you get the grade you deserve. If you thoroughly check every box, you'll pass Day 18 with confidence.

**Questions?** Ask your instructor before the submission deadline!

---

**End of Checklist - Good luck! 🚀**
