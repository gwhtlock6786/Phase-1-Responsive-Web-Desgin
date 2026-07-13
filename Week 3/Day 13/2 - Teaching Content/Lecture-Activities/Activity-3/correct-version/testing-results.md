# Browser Testing Checklist - Project Gallery Website
**Completed Review + Compatibility Findings**  
**Date:** April 14, 2026

---

## Pre-Testing Setup

- [x] Downloaded website files
- [x] Chrome installed and working
- [x] Firefox installed and working
- [x] Safari (Mac) or Edge (Windows) installed
- [x] Screenshots folder created
- [x] Bug report document ready

---

# Phase 1: Chrome Testing (Baseline - 10 minutes)

## Header
- [x] Header background displays blue
- [x] Header text visible and centered
- [x] Hover over header - slight scale effect works
- [x] Screenshot: `chrome-header.png`

**Result:** Works correctly

---

## Page Load
- [x] Page fades in on load
- [x] No flashing or missing elements
- [x] Animation smooth
- [x] Screenshot: `chrome-page-load.png`

**Result:** Works correctly

---

## Grid Layout
- [x] Cards display in responsive grid
- [x] Multiple cards visible
- [x] Grid spacing consistent
- [x] Cards resize on smaller screen
- [x] Screenshot: `chrome-grid.png`

**Result:** Works correctly

---

## Project Cards
- [x] Cards have white background
- [x] Rounded corners visible
- [x] Box shadow visible
- [x] Hover over card - lifts up
- [x] Card rotates slightly
- [x] Hover animation smooth
- [x] Screenshot: `chrome-cards.png`

**Result:** Works correctly

---

## Project Image
- [x] Gradient background visible
- [x] Hover over image - scales up
- [x] Brightness effect visible
- [x] Slight rotation works
- [x] Screenshot: `chrome-image-hover.png`

**Result:** Works correctly

---

## Text
- [x] Headings visible
- [x] Paragraph text readable
- [x] Hover over h3 changes color

**Result:** Works correctly

---

## Tech Tags
- [x] Tags display in row/wrap
- [x] Hover over tags enlarges
- [x] Background color changes
- [x] Screenshot: `chrome-tags.png`

**Result:** Works correctly

---

## Footer
- [x] Footer visible
- [x] Background dark blue
- [x] Hover slightly moves upward
- [x] Screenshot: `chrome-footer.png`

**Result:** Works correctly

---

## Overall
- [x] No console errors
- [x] All transitions smooth
- [x] All animations work

**Chrome Result:**  
✅ Everything works correctly (baseline)

---

# Phase 2: Firefox Testing (15 minutes)

## Header Comparison
- [x] Header visible  

**Expected:** smooth hover scale  
**Actual:** smooth hover scale works correctly  

**Different from Chrome?**  
- [ ] Yes  
- [x] No  

Screenshot: `firefox-header.png`

---

## Page Load Animation
- [x] Refresh page  

**Expected:** fade in  
**Actual:** fade in works correctly  

**Different from Chrome?**  
- [ ] Yes  
- [x] No  

Screenshot: `firefox-load.png`

---

## Project Cards
- [x] Hover over cards  

**Expected:** lift + rotate  
**Actual:** works correctly  

**Different from Chrome?**  
- [ ] Yes  
- [x] No  

Screenshot: `firefox-cards.png`

---

## Image Hover
- [x] Hover image  

**Expected:** scale + brighten  
**Actual:** works correctly  

**Different from Chrome?**  
- [ ] Yes  
- [x] No  

---

## Tech Tags
- [x] Hover tags  

**Expected:** enlarge  
**Actual:** works correctly  

**Different from Chrome?**  
- [ ] Yes  
- [x] No  

---

## Footer
- [x] Hover footer  

**Expected:** slight upward movement  
**Actual:** works correctly  

---

## Firefox Bugs Found
**1 minor compatibility concern**

### Issue Found
Older Firefox versions may not fully support:
```css
grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));