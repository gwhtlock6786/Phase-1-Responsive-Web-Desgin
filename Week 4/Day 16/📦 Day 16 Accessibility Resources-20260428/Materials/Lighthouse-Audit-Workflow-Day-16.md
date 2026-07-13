# Lighthouse Audit Workflow - Day 16

**Purpose**: Visual reference for running Chrome Lighthouse accessibility audits and fixing issues
**Target**: Phase 1 Week 4 students testing portfolio accessibility
**Reading Level**: 8th grade
**Format**: 2 pages, poster-worthy, simple flowchart

---

## 🚦 What is Chrome Lighthouse?

**Lighthouse** = Free accessibility testing tool built into Chrome browser

**What It Does**:
- ✅ Tests your website for accessibility issues automatically
- ✅ Gives you a score (0-100, aim for 90+)
- ✅ Lists every problem found with instructions to fix
- ✅ Works offline (Tier 2 compatible!)
- ✅ Tests against WCAG 2.1 standards

**Restaurant Analogy**:
Lighthouse is like a health inspector for restaurants:
- Inspector walks through kitchen checking cleanliness
- Inspector gives you a score and violation list
- You fix violations and pass re-inspection
- Same for websites: Lighthouse checks accessibility, you fix issues, you pass

---

## 🔄 Lighthouse Audit Process (Step-by-Step)

```
┌────────────────────────────────────────┐
│ 1. Open Chrome DevTools (F12)         │
└─────────────────┬──────────────────────┘
                  │
                  ▼
┌────────────────────────────────────────┐
│ 2. Navigate to "Lighthouse" tab       │
└─────────────────┬──────────────────────┘
                  │
                  ▼
┌────────────────────────────────────────┐
│ 3. Select "Accessibility" category     │
│    (Uncheck others)                    │
└─────────────────┬──────────────────────┘
                  │
                  ▼
┌────────────────────────────────────────┐
│ 4. Click "Analyze page load"          │
└─────────────────┬──────────────────────┘
                  │
                  ▼
┌────────────────────────────────────────┐
│ 5. Wait 10-30 seconds                  │
│    (Lighthouse tests your page)        │
└─────────────────┬──────────────────────┘
                  │
                  ▼
┌────────────────────────────────────────┐
│ 6. Review score (0-100)                │
│    • 90-100 = Excellent ✅             │
│    • 50-89 = Needs work ⚠️             │
│    • 0-49 = Poor ❌                    │
└─────────────────┬──────────────────────┘
                  │
                  ▼
┌────────────────────────────────────────┐
│ 7. Expand failed audits                │
│    (Click "▶" to see details)          │
└─────────────────┬──────────────────────┘
                  │
                  ▼
┌────────────────────────────────────────┐
│ 8. Fix issues one by one               │
│    (See "Common Fixes" below)          │
└─────────────────┬──────────────────────┘
                  │
                  ▼
┌────────────────────────────────────────┐
│ 9. Re-run audit to verify              │
│    (Click "Clear" then re-run)         │
└─────────────────┬──────────────────────┘
                  │
                  ▼
┌────────────────────────────────────────┐
│ 10. Achieve 90+ score ✅               │
│     Take screenshot as proof!          │
└────────────────────────────────────────┘
```

---

## 🎯 Score Interpretation

### What Your Score Means

| Score Range | Status | What to Do |
|-------------|--------|------------|
| **90-100** | ✅ Excellent | Professional-level! Take screenshot, celebrate, submit |
| **80-89** | ⚠️ Close | A few quick fixes needed - you're almost there! |
| **70-79** | ⚠️ Needs Work | Multiple issues - focus on alt text, ARIA, keyboard nav |
| **50-69** | ❌ Poor | Many problems - start with basics (alt text first) |
| **0-49** | ❌ Critical | Serious issues - ask instructor for help |

### Visual Score Guide

```
100 ████████████████████ Perfect (rare!)
 95 ██████████████████▓▓ Excellent (aim here!)
 90 ████████████████▓▓▓▓ Good (acceptable)
 85 ██████████████▓▓▓▓▓▓ Close (almost there)
 75 ████████████▓▓▓▓▓▓▓▓ Needs work
 50 ██████▓▓▓▓▓▓▓▓▓▓▓▓▓▓ Poor
  0 ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ Critical
```

---

## 🔍 Reading Lighthouse Results

### Lighthouse Report Structure

```
┌─────────────────────────────────────────────┐
│ Accessibility Score: 68/100 ⚠️              │
│                                              │
│ ❌ Errors (Must Fix):                       │
│   ▶ Images do not have alt attributes       │
│   ▶ Buttons do not have accessible name     │
│                                              │
│ ⚠️ Warnings (Should Fix):                   │
│   ▶ Background and foreground colors do     │
│     not have sufficient contrast            │
│                                              │
│ ✅ Passed Audits (22 audits):               │
│   ✓ HTML has valid lang attribute           │
│   ✓ [expandable list]                       │
└─────────────────────────────────────────────┘
```

### Understanding Each Issue

Click "▶" next to error to expand details:

```
▼ Images do not have alt attributes

Informative elements should aim for short,
descriptive alt text. Decorative elements
can be ignored with an empty alt attribute.

Learn more: accessibility/image-alt

Failing elements:
• <img src="project1.jpg">        ← Line 45
• <img src="logo.png">             ← Line 12
• <img src="hero-background.jpg">  ← Line 28
```

**What This Tells You**:
1. **What's wrong**: Images missing alt attributes
2. **Why it matters**: Screen readers can't describe images
3. **How to fix**: Add descriptive alt text or alt="" if decorative
4. **Where the problem is**: Specific images listed with line numbers

---

## 🛠️ Common Lighthouse Errors & Quick Fixes

### Top 5 Accessibility Errors

#### 1. "Images do not have alt attributes"

**What It Means**: Your `<img>` tags are missing alt text

**Why It Fails**: Screen readers can't describe images to blind users

**How to Fix**:
```html
<!-- ❌ BEFORE (missing alt): -->
<img src="menu.jpg">

<!-- ✅ AFTER (with descriptive alt): -->
<img src="menu.jpg" alt="Joe's Pizza menu showing appetizers, pizzas, and desserts">

<!-- ✅ AFTER (decorative image - empty alt): -->
<img src="decorative-pattern.jpg" alt="">
```

**Time to Fix**: 30 seconds per image

---

#### 2. "Buttons do not have an accessible name"

**What It Means**: Your buttons have no text or aria-label

**Why It Fails**: Screen readers don't know what button does

**How to Fix**:
```html
<!-- ❌ BEFORE (no accessible name): -->
<button>
  <span>×</span>  <!-- Just an X symbol -->
</button>

<!-- ✅ AFTER (with aria-label): -->
<button aria-label="Close menu">
  <span>×</span>
</button>

<!-- ✅ AFTER (with visible text): -->
<button>
  <span>×</span> Close
</button>
```

**Time to Fix**: 30 seconds per button

---

#### 3. "Background and foreground colors do not have sufficient contrast"

**What It Means**: Your text color is too similar to background color

**Why It Fails**: Hard to read for low vision users and in bright sunlight

**How to Fix**:
```html
<!-- ❌ BEFORE (text-gray-400 on white - fails): -->
<p class="text-gray-400">
  This text has low contrast
</p>

<!-- ✅ AFTER (text-gray-700 on white - passes): -->
<p class="text-gray-700">
  This text has good contrast
</p>

<!-- ❌ BEFORE (text-blue-300 on bg-blue-600 - may fail): -->
<div class="bg-blue-600 text-blue-300">
  Low contrast text
</div>

<!-- ✅ AFTER (text-white on bg-blue-600 - passes): -->
<div class="bg-blue-600 text-white">
  High contrast text
</div>
```

**Time to Fix**: 1-2 minutes (test different colors)

---

#### 4. "Links do not have a discernible name"

**What It Means**: Your links are empty or just say "click here"

**Why It Fails**: Screen reader users don't know where link goes

**How to Fix**:
```html
<!-- ❌ BEFORE (generic text): -->
<a href="/menu">Click here</a>

<!-- ✅ AFTER (descriptive text): -->
<a href="/menu">View our full menu and prices</a>

<!-- ❌ BEFORE (icon only, no label): -->
<a href="https://facebook.com">
  <svg><!-- Facebook icon --></svg>
</a>

<!-- ✅ AFTER (with aria-label): -->
<a href="https://facebook.com" aria-label="Follow us on Facebook">
  <svg aria-hidden="true"><!-- Facebook icon --></svg>
</a>
```

**Time to Fix**: 30 seconds per link

---

#### 5. "[user-scalable="no"] is used"

**What It Means**: Your meta viewport tag prevents mobile zoom

**Why It Fails**: Some users need to zoom text to read it

**How to Fix**:
```html
<!-- ❌ BEFORE (prevents zoom): -->
<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">

<!-- ✅ AFTER (allows zoom): -->
<meta name="viewport" content="width=device-width, initial-scale=1">
```

**Time to Fix**: 10 seconds (delete user-scalable=no)

---

## 📋 Systematic Fix Workflow

### Step-by-Step Process to Reach 90+

```
1. BASELINE AUDIT (10 minutes)
   ├─ Run Lighthouse accessibility audit
   ├─ Take screenshot of starting score
   ├─ List all issues in document
   └─ Prioritize: errors first, warnings second

2. FIX ALT TEXT (15 minutes)
   ├─ Find all <img> tags in your HTML
   ├─ Add alt="description" to informative images
   ├─ Add alt="" to decorative images
   ├─ Save and re-run Lighthouse
   └─ Verify score improved (usually +10-20 points)

3. ADD ARIA LABELS (15 minutes)
   ├─ Find icon-only buttons and links
   ├─ Add aria-label="action description"
   ├─ Add aria-current="page" to navigation
   ├─ Save and re-run Lighthouse
   └─ Verify score improved (usually +5-10 points)

4. TEST KEYBOARD NAVIGATION (20 minutes)
   ├─ Press Tab through entire site
   ├─ Add focus:ring-2 to all interactive elements
   ├─ Replace <div onclick> with <button>
   ├─ Verify tab order is logical
   ├─ Save and re-run Lighthouse
   └─ Verify score improved (usually +5-15 points)

5. FIX COLOR CONTRAST (10 minutes)
   ├─ Check Lighthouse contrast warnings
   ├─ Change text colors to darker shades
   ├─ Test readability visually
   ├─ Save and re-run Lighthouse
   └─ Verify score at 90+ ✅

6. FINAL VERIFICATION (10 minutes)
   ├─ Run final Lighthouse audit
   ├─ Verify 90+ score achieved
   ├─ Take screenshot (proof!)
   ├─ Test keyboard navigation one more time
   ├─ Commit to Git with clear message
   └─ Celebrate! 🎉
```

**Total Time**: 80-90 minutes for most portfolios

---

## 💡 Pro Tips

### Tip 1: Fix One Category at a Time
✅ **DO**: Fix all alt text → re-run Lighthouse → fix all ARIA → re-run Lighthouse
❌ **DON'T**: Try to fix everything at once without testing

**Why**: Easier to see progress, easier to debug if something breaks

---

### Tip 2: Always Click "Clear" Before Re-Running
✅ **DO**: Click "Clear" button, then "Analyze page load"
❌ **DON'T**: Just refresh page - may show cached old results

**Why**: Lighthouse sometimes caches results, "Clear" forces fresh test

---

### Tip 3: Read Error Messages Carefully
✅ **DO**: Click "▶" to expand errors, read full explanation
❌ **DON'T**: Just look at score and guess what's wrong

**Why**: Lighthouse tells you EXACTLY what to fix and how

---

### Tip 4: Test After Every Major Change
✅ **DO**: Save → Refresh browser → Re-run Lighthouse after each fix category
❌ **DON'T**: Make 50 changes without testing

**Why**: Easier to know which change broke something if testing frequently

---

### Tip 5: Use chatPCC for Help
✅ **DO**: Ask "What does this Lighthouse error mean: [paste error text]"
❌ **DON'T**: Struggle alone when you don't understand an error

**Why**: AI can explain technical errors in simple terms

---

## 🎯 Quick Reference: Lighthouse → Fix Mapping

| Lighthouse Says | You Fix By | Example |
|-----------------|------------|---------|
| Images missing alt | Add `alt="description"` | `<img src="pizza.jpg" alt="Pepperoni pizza">` |
| Buttons no name | Add `aria-label` or text | `<button aria-label="Close">×</button>` |
| Low contrast | Change text/bg color | `text-gray-400` → `text-gray-700` |
| Links no name | Add descriptive text | "Click here" → "View menu" |
| User scalable no | Remove from viewport meta | Delete `user-scalable=no` |
| Missing form labels | Add `<label for="id">` | `<label for="email">Email</label>` |
| Heading skip levels | Fix hierarchy | h1 → h4 should be h1 → h2 → h3 → h4 |
| No focus visible | Add `focus:ring-2` | `class="focus:ring-2 focus:ring-blue-500"` |

---

## 🆘 Troubleshooting

### Problem: Score Didn't Improve After Fixes

**Possible Causes**:
1. Didn't click "Clear" before re-running (viewing cached results)
2. Didn't save HTML file (Ctrl+S)
3. Didn't refresh browser after saving
4. Fixed wrong elements (read which specific elements failed)

**Solution**:
- Save file (Ctrl+S)
- Refresh browser (Ctrl+R)
- Click "Clear" in Lighthouse
- Run new audit
- If still not improved, ask chatPCC: "Why didn't my Lighthouse score improve? [describe what you fixed]"

---

### Problem: Don't Understand Error Message

**Solution**:
- Click "Learn more" link in Lighthouse (if available)
- Copy exact error text
- Ask chatPCC: "Explain this Lighthouse accessibility error in simple terms: [paste error]"
- Check Accessibility Fundamentals Reference guide
- Ask instructor during class

---

### Problem: Score Stuck at 85-89 (Close but Not 90+)

**Solution**:
- Review "Warnings" section in Lighthouse (not just "Errors")
- Check for remaining contrast issues
- Verify ALL images have alt text (even small icons)
- Test keyboard navigation (Tab through entire site)
- Look for hidden issues: `<html lang="en">` attribute, heading hierarchy
- Last 5-10 points are often 1-2 small fixes!

---

### Problem: Score Went DOWN After Fixes

**Possible Causes**:
1. Accidentally broke something (typo in HTML)
2. Added wrong ARIA attributes
3. Removed important elements

**Solution**:
- Undo last changes (Ctrl+Z)
- Re-run Lighthouse to confirm score back up
- Fix one thing at a time, test after each fix
- Ask chatPCC: "I added [describe change] and my score went down. What went wrong?"

---

## 📸 Before/After Screenshots

**Take Screenshots for Proof**:

1. **BEFORE** (baseline):
   - Run initial Lighthouse audit
   - Take full screenshot showing score
   - Save as `portfolio-accessibility-before.png`

2. **AFTER** (final):
   - Run final Lighthouse audit showing 90+
   - Take full screenshot
   - Save as `portfolio-accessibility-after.png`

3. **Submit Both to Moodle** as proof of improvement

---

## ✅ Final Checklist

Before considering your portfolio "accessible":
- [ ] Lighthouse accessibility score is 90+
- [ ] All images have descriptive alt text (or alt="" if decorative)
- [ ] Icon buttons have aria-label
- [ ] Can Tab through entire site with visible focus indicators
- [ ] Text contrast passes (no red warnings)
- [ ] Form inputs have associated labels
- [ ] Navigation shows current page (aria-current="page")
- [ ] Before/after screenshots saved
- [ ] Changes committed to Git with clear message

**When all checked** → You have a professionally accessible portfolio! 🎉

---

## 🎉 Celebrate Your Achievement

**90+ Lighthouse Score** = Professional-level accessibility

You've made your website work for:
- 👁️‍🗨️ Screen reader users
- ⌨️ Keyboard-only users
- 🎨 Color blind users
- 📱 Mobile users who zoom text
- ✨ Everyone in different situations

**This is employable skill!** Put "WCAG 2.1 Level AA compliant" on your resume.

---

**Document Version**: 1.0
**Created**: 2025-11-10
**Phase**: 1 - Digital Foundations
**Week**: 4 - Day 16
**Tier**: 2 (Limited Internet, Local Infrastructure)
