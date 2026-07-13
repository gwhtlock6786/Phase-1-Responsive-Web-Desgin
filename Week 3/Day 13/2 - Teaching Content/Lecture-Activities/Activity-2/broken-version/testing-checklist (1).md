# Browser Testing Checklist - Bella's Italian Restaurant

Use this checklist to systematically test the restaurant website.

---

## Pre-Testing Setup

- [ ] Downloaded website files (index.html, styles.css)
- [ ] Chrome installed and working
- [ ] Firefox installed and working
- [ ] Safari (Mac) or Edge (Windows) installed and working
- [ ] Screenshots folder created
- [ ] Bug report document ready

---

## Phase 1: Chrome Testing (Baseline - 10 minutes)

### Homepage Navigation
- [ ] Navigation bar displays horizontally
- [ ] Logo visible on left
- [ ] Menu items (Home, Menu, About, Contact) in a row
- [ ] Hover over menu items - background changes smoothly
- [ ] **Screenshot**: `chrome-navigation.png`

### Hero Section
- [ ] Hero background displays
- [ ] Title "Authentic Italian Cuisine" visible
- [ ] Subtitle visible
- [ ] "View Menu" button displays
- [ ] Hero content fades in when page loads
- [ ] Hover over button - scales up smoothly
- [ ] **Screenshot**: `chrome-hero.png`

### Menu Cards Section
- [ ] Three menu cards in a row
- [ ] Pizza, Pasta, Salad cards visible
- [ ] Prices display in red
- [ ] Hover over cards - they lift up
- [ ] "Order Now" buttons work on hover
- [ ] **Screenshot**: `chrome-menu.png`

### About Section
- [ ] Text readable
- [ ] Background is light gray

### Contact Section
- [ ] Two-column layout (info on left, form on right)
- [ ] Form inputs visible
- [ ] Submit button styled

### Overall
- [ ] No console errors (F12 → Console tab)
- [ ] All sections load properly
- [ ] Smooth scrolling

**Chrome Result**: ✅ Everything works perfectly (this is our baseline)

---

## Phase 2: Firefox Testing (15 minutes)

### Navigation Comparison
- [ ] Navigation bar displays
- **Expected**: Items horizontal
- **Actual**: _________________________
- **Different from Chrome?**: [ ] Yes  [ ] No
- **Screenshot**: `firefox-navigation.png`

**Investigation**:
- Open DevTools (F12)
- Inspect `.navbar` element
- Check Styles panel for `display: flex`
- Is it crossed out or has warnings?
- Note: _________________________

---

### Hero Animation Comparison
- [ ] Refresh page to see animation
- **Expected**: Hero content fades in from bottom
- **Actual**: _________________________
- **Different from Chrome?**: [ ] Yes  [ ] No
- **Screenshot**: `firefox-hero.png`

**Investigation**:
- Inspect `.hero-content` element
- Check for `animation` property
- Look for crossed-out animation rules
- Note: _________________________

---

### Button Transitions Comparison
- [ ] Hover over "View Menu" button
- **Expected**: Smooth color change and scale up
- **Actual**: _________________________
- **Different from Chrome?**: [ ] Yes  [ ] No

**Investigation**:
- Inspect `.btn-primary` element
- Check `:hover` state
- Look for `transition` and `transform` properties
- Note: _________________________

---

### Menu Cards Comparison
- [ ] Hover over menu cards
- **Expected**: Cards lift up smoothly
- **Actual**: _________________________
- **Different from Chrome?**: [ ] Yes  [ ] No

---

**Firefox Bugs Found**: _____

---

## Phase 3: Safari/Edge Testing (15 minutes)

### Navigation Comparison
- [ ] Navigation displays
- **Expected**: Items horizontal
- **Actual**: _________________________
- **Different from Chrome/Firefox?**: [ ] Yes  [ ] No
- **Screenshot**: `safari-navigation.png`

---

### Hero Animation Comparison
- [ ] Refresh page
- **Expected**: Fade-in animation
- **Actual**: _________________________
- **Different?**: [ ] Yes  [ ] No
- **Screenshot**: `safari-hero.png`

**Investigation**:
- Open DevTools (Cmd+Option+I on Mac, F12 on Windows)
- Inspect hero animation
- Look for missing `-webkit-` prefixes
- Note: _________________________

---

### Button Transitions Comparison
- [ ] Hover over "View Menu" button
- **Expected**: Smooth scale effect
- **Actual**: _________________________
- **Different?**: [ ] Yes  [ ] No

**Investigation**:
- Inspect button hover state
- Check for `-webkit-transform` prefix
- Note: _________________________

---

### Menu Cards Comparison
- [ ] Hover over menu cards
- **Expected**: Lift up with smooth transition
- **Actual**: _________________________
- **Different?**: [ ] Yes  [ ] No

---

**Safari/Edge Bugs Found**: _____

---

## Bug Summary

| Bug # | Element | Browser(s) | Severity | Description |
|-------|---------|-----------|----------|-------------|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## Severity Ratings

**Critical**: Layout broken, feature doesn't work
**Medium**: Styling wrong but usable
**Minor**: Tiny visual difference

---

## Expected Bugs (Don't look until you've tested!)

<details>
<summary>Click to reveal expected bugs</summary>

1. **Navigation Flexbox** (Firefox/Safari) - Missing vendor prefixes for `display: flex`
2. **Hero Animation** (Safari) - Missing `-webkit-animation` and `@-webkit-keyframes`
3. **Button Transitions** (Safari) - Missing `-webkit-transition` and `-webkit-transform`
4. **CSS Variables** (Older browsers) - Missing fallback colors
5. **Card Hover Effects** (Safari) - Missing `-webkit-transform`

</details>

---

## Next Steps

After completing this checklist:
1. Prioritize bugs (Critical → Medium → Minor)
2. Fix at least 3 bugs
3. Test fixes in ALL browsers
4. Commit each fix to Git with clear message
5. Submit testing documentation to Moodle
