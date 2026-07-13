# Coastal Seafood Bistro - Complete Responsive Website

## Phase 1 Week 2 Day 9 Complete Example

This is a fully responsive restaurant website demonstrating all the concepts learned in Week 2:

### Features Demonstrated

**Responsive Design:**
- Mobile-first CSS approach
- Three breakpoints: 768px (tablet), 1024px (desktop), 1440px (wide desktop)
- Responsive navigation (vertical on mobile → horizontal on desktop)
- Responsive grid layouts (1 column → 2 columns → 3 columns → 4 columns)
- Flexible typography with rem units
- Responsive images and spacing

**HTML Structure:**
- Semantic HTML5 elements
- Multi-page website with consistent navigation
- Proper form structure
- Accessible markup

**CSS Techniques:**
- Mobile-first media queries
- CSS Grid for card layouts
- Flexbox for navigation
- CSS transitions and hover effects
- Gradient backgrounds
- Box shadows

### File Structure

```
complete-responsive-site/
├── index.html          # Home page
├── menu.html           # Menu page with 8 menu items
├── about.html          # About page with team section
├── contact.html        # Contact page with form
├── styles.css          # Single stylesheet for entire site
└── README.md           # This file
```

### How to Use

1. **Open in Browser:** Open `index.html` in your web browser
2. **Test Responsiveness:** Resize your browser window to see layout changes at:
   - 768px (mobile → tablet)
   - 1024px (tablet → desktop)
   - 1440px (desktop → wide desktop)
3. **Use DevTools:** Press F12 and use responsive design mode to simulate different devices

### Testing Breakpoints

**Mobile (< 768px):**
- Single column layout
- Vertical navigation
- Full-width cards
- Smaller text sizes

**Tablet (768px - 1023px):**
- Two column layout
- Horizontal navigation
- Medium spacing
- Medium text sizes

**Desktop (1024px - 1439px):**
- Three column layout
- Horizontal navigation with more spacing
- Larger text sizes
- Max-width container (1400px)

**Wide Desktop (≥ 1440px):**
- Four columns for menu grid
- Full features

### Student Learning Objectives

After studying this example, students should be able to:

1. **Understand mobile-first approach** - Why we start with mobile styles and enhance for larger screens
2. **Use media queries effectively** - When and how to add breakpoints
3. **Create responsive grids** - Using CSS Grid to change column counts
4. **Build responsive navigation** - Transform vertical nav to horizontal
5. **Apply consistent styling** - One stylesheet for multiple pages
6. **Structure multi-page sites** - Organize related HTML files

### Common Student Questions

**Q: Why does the CSS file start with mobile styles?**
A: Mobile-first approach! Most restaurant traffic is from phones (60%+). Start with the simplest layout, then enhance for larger screens.

**Q: Why use `min-width` instead of `max-width` in media queries?**
A: Mobile-first! `min-width` means "screens AT LEAST this wide", so we add features as screens get bigger.

**Q: Can I have different CSS files for each page?**
A: You could, but one stylesheet is better! It's more maintainable and browsers cache it so subsequent pages load faster.

**Q: Why are there so many comments in the CSS?**
A: To help YOU learn! In real projects, we'd have fewer comments, but these explain WHY we make each decision.

### Next Steps for Students

Try these modifications:
1. Add a fifth page (e.g., "Gallery" or "Reservations")
2. Change the color scheme throughout
3. Add a fourth breakpoint at 1800px
4. Create different card styles for each page
5. Add more menu items and watch them automatically fit the grid

### Real-World Application

This example mimics actual restaurant websites like:
- Local seafood restaurants
- Family-owned dining establishments
- Small business websites

The skills learned here directly transfer to employment as a junior web developer!

---

## Instructor Notes

**Teaching Time:** 6 hours (one full day)

**Progression:**
1. Show complete site on different devices (30 min)
2. Walk through HTML structure (60 min)
3. Explain mobile-first CSS approach (90 min)
4. Demonstrate each breakpoint change (60 min)
5. Students modify and customize (180 min)

**Assessment:**
Students should be able to:
- Explain why mobile-first is better than desktop-first
- Identify which styles apply at which breakpoints
- Add a new page following the existing pattern
- Modify breakpoints and understand the impact

**Common Mistakes to Watch For:**
- Using `max-width` instead of `min-width` (desktop-first thinking)
- Forgetting `<meta viewport>` tag (site won't be responsive!)
- Fixed pixel widths instead of flexible layouts
- Not testing on actual devices or DevTools

---

## Technical Standards Met

✅ HTML5 valid
✅ CSS3 valid
✅ Responsive on mobile, tablet, desktop
✅ Semantic HTML structure
✅ Accessible navigation
✅ Offline-ready (no external dependencies)
✅ Substitute teacher ready (extensive documentation)
✅ Service industry focused (restaurant theme)

---

Created for Persevere Curriculum 2025 - Phase 1 Week 2 Day 9
