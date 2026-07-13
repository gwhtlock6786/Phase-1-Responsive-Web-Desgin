# Day 19: Code Quality Self-Assessment Checklist

## Purpose

Before submitting your portfolio, use this checklist to ensure your code meets professional standards. Every checkbox represents a quality standard that employers look for when reviewing candidate portfolios.

**Goal:** Check off at least 18 out of 21 items (85%+) before submission.

---

## How to Use This Checklist

1. Open your portfolio HTML file in VS Code
2. Go through each section below
3. Check the box if your code meets the standard
4. Fix any unchecked items before submitting
5. Have a classmate review your code using this same checklist

---

## 1. HTML Quality (6 checkboxes)

### Basic Structure
- [ ] **DOCTYPE and Meta Tags**
  - File starts with `<!DOCTYPE html>`
  - Includes `<meta charset="UTF-8">`
  - Includes viewport meta tag for responsive design
  - Has descriptive `<title>` tag

- [ ] **Semantic HTML Elements**
  - Uses `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
  - Uses `<article>` for self-contained content (like project cards)
  - No generic `<div>` where semantic element is appropriate
  - Uses `<ul>`/`<ol>` for lists (navigation, skills, etc.)

### Content Quality
- [ ] **Proper Heading Hierarchy**
  - Only one `<h1>` tag (your name)
  - `<h2>` tags for major sections (About, Projects, Skills, Contact)
  - `<h3>` tags for subsections (project names, skill categories)
  - Headings are in logical order (don't skip levels)

- [ ] **Image Best Practices**
  - All images have descriptive `alt` text
  - Alt text describes what's shown, not just "image" or "photo"
  - Images use proper sizing (no giant files)
  - Profile photo and project screenshots are included

### Form Quality
- [ ] **Accessible Forms**
  - All inputs have associated `<label>` tags
  - Labels use `for` attribute matching input `id`
  - Required fields marked with `required` attribute
  - Form uses proper input types (`email`, `text`, `textarea`)

### Links and Navigation
- [ ] **Professional Links**
  - All links go to real URLs (no `href="#"` dummy links)
  - External links use `target="_blank"` and `rel="noopener noreferrer"`
  - Navigation links work correctly (jump to sections)
  - Contact information (email, GitHub) is clickable and accurate

---

## 2. CSS/Tailwind Quality (5 checkboxes)

### Styling Approach
- [ ] **Tailwind CSS Implementation**
  - Uses Tailwind CSS classes (no inline `style` attributes)
  - Uses responsive classes (`md:`, `lg:`) for mobile-first design
  - Color scheme is professional and consistent
  - Typography is readable (good font sizes and line spacing)

### Responsive Design
- [ ] **Mobile-Friendly Layout**
  - Website looks good on phone screens (320px width)
  - Layout adapts at tablet size (768px)
  - Layout works on desktop (1024px+)
  - Text is readable at all screen sizes (not too small)

### Visual Polish
- [ ] **Professional Appearance**
  - Consistent spacing between sections
  - Aligned elements (text, images, buttons)
  - Good use of white space (not cramped)
  - Color contrast is readable (dark text on light background)

### Interactive Elements
- [ ] **User Experience**
  - Hover states on links and buttons
  - Focus states visible for keyboard navigation
  - Buttons look clickable (proper styling)
  - Smooth transitions on interactive elements

### Layout Quality
- [ ] **Grid and Flexbox Usage**
  - Projects section uses grid layout
  - Navigation uses flexbox
  - Content is centered and contained properly
  - No horizontal scrolling on mobile

---

## 3. Documentation Quality (6 checkboxes)

### Section Comments
- [ ] **Major Section Headers**
  - Each major section has a header comment
  - Comments use proper HTML syntax `<!-- comment -->`
  - Section headers are clear and descriptive
  - Comments separate distinct parts of the page

### Explanatory Comments
- [ ] **Complex Code Explanations**
  - Complex layouts have explanatory comments
  - Accessibility features are documented
  - Non-obvious decisions are explained
  - Comments explain "why" not just "what"

### Comment Quality
- [ ] **Professional Documentation Style**
  - No obvious/redundant comments (`<!-- This is a div -->`)
  - Multi-line comments are properly formatted
  - Comments add value and context
  - No commented-out dead code left in file

### Code Organization
- [ ] **Clean Indentation**
  - Consistent indentation (2 or 4 spaces)
  - Nested elements are properly indented
  - Closing tags align with opening tags
  - Code is readable and organized

### File Header
- [ ] **Metadata Comments**
  - File includes basic header comment
  - Header describes purpose of the file
  - Name and date included in header
  - Technologies used are listed

### TODO Management
- [ ] **Action Items**
  - Important TODOs are clearly marked
  - Uses standard tags (`TODO:`, `FIXME:`, `NOTE:`)
  - Placeholders are noted (temporary images, etc.)
  - Plans for improvements are documented

---

## 4. Git Quality (4 checkboxes)

### Repository Setup
- [ ] **GitHub Repository**
  - Portfolio is in a GitHub repository
  - Repository name is professional (e.g., `portfolio`, `john-smith-portfolio`)
  - Repository has a README file
  - README includes project description and technologies used

### Commit History
- [ ] **Meaningful Commits**
  - At least 10+ commits showing progression
  - Commit messages are descriptive (not "update" or "fix")
  - Commits show incremental work (not one giant commit)
  - Commit history tells the story of building the portfolio

### Repository Quality
- [ ] **Clean Repository**
  - No unnecessary files (`.DS_Store`, `Thumbs.db`)
  - No sensitive information (emails, phone numbers in code)
  - Proper `.gitignore` if needed
  - Repository is public (for employers to view)

### Portfolio Deployment (Bonus)
- [ ] **Live Site (Optional but Recommended)**
  - Portfolio is deployed online (GitHub Pages, Netlify, Vercel)
  - Live URL is included in README
  - Live site works correctly
  - URL is shared in contact information

---

## Scoring Guide

### Count Your Checkboxes

**Total Score:** _____ / 21

### Score Interpretation

**21/21 (100%)** - Outstanding Quality
- Your portfolio exceeds professional standards
- Ready to submit to any employer
- Shows exceptional attention to detail

**18-20 (85-95%)** - Professional Quality
- Portfolio meets all professional standards
- Ready to submit for job applications
- Demonstrates strong technical skills

**15-17 (71-84%)** - Good Quality
- Portfolio is functional and well-made
- A few areas need improvement
- Fix remaining items before submitting

**12-14 (57-70%)** - Needs Improvement
- Portfolio has good foundation but gaps
- Address unchecked items before submission
- Seek instructor feedback

**Below 12 (below 57%)** - Not Ready
- Portfolio needs significant work
- Review examples and best practices
- Work with instructor to improve quality

---

## Action Steps Based on Score

### If you scored 18+
Great work! Your portfolio is ready to submit.

**Next steps:**
1. Have a peer review using this checklist
2. Test on different devices (phone, tablet, desktop)
3. Submit with confidence!

### If you scored 15-17
You're close! Just a few improvements needed.

**Next steps:**
1. Focus on unchecked items
2. Review the professional quality example
3. Ask instructor to review specific areas
4. Retest with this checklist

### If you scored below 15
Your portfolio needs more work before submission.

**Next steps:**
1. Review the quality comparison guide
2. Compare your code to the professional example
3. Schedule time with instructor for help
4. Work through unchecked items systematically
5. Retest when improvements are made

---

## Peer Review Process

Have a classmate review your portfolio using this checklist:

**Peer Reviewer Name:** _____________________

**Date Reviewed:** _____________________

**Peer's Score:** _____ / 21

**Top 3 Strengths:**
1. _____________________
2. _____________________
3. _____________________

**Top 3 Improvements Needed:**
1. _____________________
2. _____________________
3. _____________________

**Overall Impression:**
_____________________
_____________________
_____________________

---

## Common Issues and Quick Fixes

### "I'm missing semantic HTML"
**Fix:** Replace `<div>` with appropriate semantic elements
- Navigation? Use `<nav>`
- Main content? Use `<main>`
- Sections? Use `<section>`
- Self-contained content? Use `<article>`

### "I have no comments"
**Fix:** Add section headers before major sections
```html
<!--
  ===========================================
  PROJECTS SECTION
  ===========================================
  Portfolio projects with descriptions
-->
<section id="projects">
```

### "Images have no alt text"
**Fix:** Add descriptive alt attributes
```html
<!-- Before -->
<img src="project.jpg">

<!-- After -->
<img src="project.jpg" alt="Screenshot of Shift Scheduler showing weekly calendar">
```

### "Forms have no labels"
**Fix:** Add proper label-input associations
```html
<!-- Before -->
<input type="text" placeholder="Name">

<!-- After -->
<label for="name">Name</label>
<input type="text" id="name" name="name" placeholder="Your full name">
```

### "Links go nowhere"
**Fix:** Replace dummy links with real URLs
```html
<!-- Before -->
<a href="#">View Project</a>

<!-- After -->
<a href="https://github.com/yourname/project">View Project</a>
```

---

## Final Checklist Before Submission

- [ ] Ran through full quality checklist (scored 18+)
- [ ] Had peer review completed
- [ ] Tested on mobile phone
- [ ] Tested on desktop browser
- [ ] All links work correctly
- [ ] All images load properly
- [ ] Contact information is accurate
- [ ] Spell-checked all text content
- [ ] Committed final version to Git
- [ ] Reviewed one more time in browser

**Signature:** _____________________

**Date:** _____________________

---

## Remember

Quality code isn't about being perfect—it's about demonstrating professionalism and attention to detail. Employers reviewing your portfolio are looking for developers who:

- Write clean, organized code
- Care about accessibility and user experience
- Document their work for others
- Follow industry best practices
- Pay attention to details

**Your portfolio code IS a project that showcases your skills!**
