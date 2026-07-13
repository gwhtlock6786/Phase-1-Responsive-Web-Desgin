# Lighthouse Audit Guide - Day 16

## Introduction: Making Your Website Accessible to Everyone

### What is Lighthouse?

Lighthouse is a powerful tool built right into Google Chrome that checks your website for quality and accessibility. Think of it like a health checkup for your website - it tests how well your site works for people with disabilities.

**Why does this matter?**

1. **Legal Requirements**: Many companies are required by law (ADA - Americans with Disabilities Act) to have accessible websites. If you can build accessible sites, you're more valuable to employers.

2. **More Users**: About 1 in 4 adults in the US has some type of disability. Making your site accessible means more people can use it.

3. **Better for Everyone**: Features that help people with disabilities (like captions on videos or clear button labels) make websites better for everyone.

4. **Job Skills**: Employers specifically look for developers who understand accessibility. It's a required skill for most web development jobs paying $65K+.

### What Do Accessibility Audits Check?

Lighthouse checks for common problems that make websites hard to use:

- Can screen readers understand your content?
- Can people navigate using only a keyboard?
- Do your images have descriptions?
- Can people with color blindness read your text?
- Are your forms labeled clearly?
- Is your content organized logically?

### Target Score: 90+

For your portfolio projects, you should aim for a Lighthouse accessibility score of **90 or higher**. This shows employers that you:
- Understand professional web development standards
- Care about all users
- Write quality code
- Follow industry best practices

Scores below 90 suggest your website might be difficult or impossible for some people to use.

---

## Step-by-Step: Running Your First Accessibility Audit

Follow these steps exactly to run a Lighthouse audit on any webpage:

### Step 1: Open Your Website in Chrome

1. Open Google Chrome browser
2. Open the HTML file you want to test (you can drag the file into Chrome or use File → Open)
3. Make sure the page is fully loaded

**Note**: Lighthouse works completely offline - you don't need internet to run audits.

### Step 2: Open Chrome DevTools

There are three ways to open DevTools:

**Option 1**: Press `F12` on your keyboard (easiest)

**Option 2**: Right-click anywhere on the page and select "Inspect"

**Option 3**: Click the three dots menu in Chrome → More Tools → Developer Tools

You should see a panel appear at the bottom or side of your browser with lots of tabs.

### Step 3: Find the Lighthouse Tab

Look across the top of the DevTools panel for tabs. You should see:
- Elements
- Console
- Sources
- Network
- **Lighthouse** ← Click this one

**Can't see Lighthouse?** Click the `>>` arrows at the end of the tabs to show more options.

### Step 4: Configure the Audit

Once you're in the Lighthouse tab, you'll see several options:

1. **Categories**: Check ONLY "Accessibility" (uncheck Performance, Best Practices, SEO)
   - We're focusing on accessibility today
   - You can test other categories later

2. **Device**: Choose "Desktop"
   - Desktop audits are simpler to understand when learning

3. **Mode**: Use "Navigation" (default)
   - This tests the page as it loads

### Step 5: Run the Audit

1. Click the blue "Analyze page load" button
2. Chrome will reload your page and run tests (takes 10-30 seconds)
3. You'll see a loading indicator - don't close the browser

### Step 6: Read Your Results

When the audit finishes, you'll see:

**Top of Report**: A big score from 0-100
- 0-49: Red (Poor - major accessibility problems)
- 50-89: Orange (Needs Improvement - some problems)
- 90-100: Green (Good - meets professional standards)

**Below the Score**: A list of issues organized by importance:
- **Failures** (red): Serious problems that MUST be fixed
- **Warnings** (orange): Things that might be problems
- **Passed Audits** (green): Things you did correctly

### Understanding Each Issue

Each issue in the report shows:

1. **What's Wrong**: Description of the problem
2. **Why It Matters**: How this affects users
3. **Where**: Which elements have the problem (click to expand)
4. **How to Fix**: Link to detailed instructions

**Example Issue Format**:
```
❌ Images do not have alt attributes
   - 3 elements affected
   - Screen reader users won't know what images show
   - [Learn more] (click for fixing instructions)
```

### Saving Your Report

To keep a record of your audit:

1. Click the gear icon in Lighthouse tab
2. Check "Save as Gist" or take a screenshot
3. Save reports before AND after fixing issues
4. This shows employers your improvement process

---

## Understanding Accessibility Scores

### What Scores Mean

Lighthouse uses a 0-100 scale:

**90-100 (Green - Good)**
- Professional quality
- Safe to show employers
- Meets legal standards
- Ready for production websites

**50-89 (Orange - Needs Improvement)**
- Has accessibility problems
- Not ready for portfolio
- Needs fixes before job applications
- Common for first attempts

**0-49 (Red - Poor)**
- Serious accessibility barriers
- Would fail legal compliance
- Major usability problems
- Needs significant work

### How Scores Are Calculated

Lighthouse runs about 50 different tests. Each test is either:
- **Pass**: 100% score for that test
- **Fail**: 0% score for that test

Your overall score is the average of all tests, but:
- Some tests are weighted more heavily (more important)
- One critical failure can significantly lower your score
- Fixing high-impact issues improves your score fastest

### Which Checks Matter Most

**Critical Issues** (fix these first):
1. Missing alt text on images
2. Form inputs without labels
3. Buttons/links with no text
4. Poor color contrast
5. Improper heading order

**Important Issues** (fix after critical):
1. Missing ARIA labels on interactive elements
2. Duplicate IDs
3. Missing language attribute on `<html>`
4. Insufficient link text ("click here")

**Lower Impact Issues**:
1. Meta tags
2. Link best practices
3. Advanced ARIA patterns

### Common Misconceptions

**Myth**: "A score of 100 means my site is perfect"
**Reality**: Lighthouse can't test everything. Some accessibility issues require human judgment (like whether alt text is actually descriptive).

**Myth**: "I can ignore warnings"
**Reality**: Warnings often indicate real problems. Review each one carefully.

**Myth**: "Accessibility is just for screen readers"
**Reality**: Accessibility helps people with vision, hearing, motor, and cognitive disabilities, plus temporary impairments (like a broken arm).

---

## Common Accessibility Issues & How to Fix Them

### Issue 1: Images Do Not Have Alt Attributes

**What This Means**: Your images don't have descriptions, so screen reader users don't know what the images show.

**Why It Matters**: Blind users completely miss visual information without alt text.

**Before (WRONG)**:
```html
<img src="restaurant-interior.jpg">
<img src="logo.png">
<img src="menu-icon.svg">
```

**After (CORRECT)**:
```html
<!-- Decorative image: describe what you see -->
<img src="restaurant-interior.jpg" alt="Modern restaurant dining room with wood tables and hanging lights">

<!-- Logo: describe the company name -->
<img src="logo.png" alt="Joe's Pizza logo">

<!-- Functional image: describe the action -->
<img src="menu-icon.svg" alt="Open menu">
```

**Special Case - Decorative Images**:
```html
<!-- Pure decoration, no information: use empty alt -->
<img src="decorative-divider.png" alt="">
```

### Issue 2: Form Elements Do Not Have Associated Labels

**What This Means**: Your form inputs don't have visible labels or proper connections to their labels.

**Why It Matters**: Users can't tell what information to enter, and screen readers can't announce the purpose of each field.

**Before (WRONG)**:
```html
<!-- No label at all -->
<input type="text" name="username">

<!-- Label exists but not connected -->
<p>Email Address</p>
<input type="email" name="email">

<!-- Placeholder is NOT a label -->
<input type="text" placeholder="Enter your name">
```

**After (CORRECT)**:
```html
<!-- Proper label with for/id connection -->
<label for="username">Username:</label>
<input type="text" id="username" name="username">

<!-- Alternative: wrap input in label -->
<label>
  Email Address:
  <input type="email" name="email">
</label>

<!-- Include both label AND helpful placeholder -->
<label for="fullname">Full Name:</label>
<input type="text" id="fullname" name="fullname" placeholder="First and last name">
```

### Issue 3: Links Do Not Have Discernible Names

**What This Means**: Your links don't have clear text explaining where they go.

**Why It Matters**: Screen reader users navigate by links. If link text isn't descriptive, they can't tell where links go.

**Before (WRONG)**:
```html
<!-- Vague text -->
<a href="menu.html">Click here</a>
<a href="about.html">Read more</a>

<!-- Icon without text -->
<a href="home.html">
  <img src="home-icon.svg">
</a>

<!-- Empty link -->
<a href="contact.html"></a>
```

**After (CORRECT)**:
```html
<!-- Descriptive text -->
<a href="menu.html">View our full menu</a>
<a href="about.html">Read more about our history</a>

<!-- Icon with alt text -->
<a href="home.html">
  <img src="home-icon.svg" alt="Return to homepage">
</a>

<!-- Or icon with aria-label -->
<a href="home.html" aria-label="Return to homepage">
  <img src="home-icon.svg" alt="">
</a>
```

**Pro Tip**: Link text should make sense out of context. Users often navigate by tabbing through links only.

### Issue 4: Heading Elements Are Not in Sequentially-Descending Order

**What This Means**: Your heading levels skip numbers or are out of order.

**Why It Matters**: Screen readers use headings as a table of contents. Skipping levels confuses the page structure.

**Before (WRONG)**:
```html
<!-- Skips from h1 to h3 -->
<h1>Welcome to Joe's Pizza</h1>
<h3>Our Menu</h3>
<h2>About Us</h2>

<!-- Uses h2 before h1 -->
<h2>Our Restaurant</h2>
<h1>Welcome</h1>

<!-- Multiple h1 tags -->
<h1>Header</h1>
<h1>Main Content</h1>
```

**After (CORRECT)**:
```html
<!-- Proper sequential order -->
<h1>Welcome to Joe's Pizza</h1>
  <h2>Our Menu</h2>
    <h3>Pizza Specialties</h3>
    <h3>Pasta Dishes</h3>
  <h2>About Us</h2>
    <h3>Our Story</h3>
    <h3>Our Team</h3>

<!-- Only one h1 per page -->
<h1>Restaurant Name</h1>
<h2>Main Sections</h2>
<h3>Subsections</h3>
```

**Rules to Remember**:
1. One `<h1>` per page (your main title)
2. Don't skip levels (h1 → h2 → h3, not h1 → h3)
3. You can go back up levels (h3 → h2 is fine)
4. Think of headings like an outline

### Issue 5: Background and Foreground Colors Do Not Have Sufficient Contrast

**What This Means**: Your text color and background color are too similar, making text hard to read.

**Why It Matters**: People with low vision or color blindness can't read low-contrast text.

**Before (WRONG)**:
```html
<!-- Light gray text on white background -->
<p style="color: #cccccc; background: white;">
  This text is nearly invisible to many users
</p>

<!-- Dark blue text on black background -->
<p style="color: #000088; background: black;">
  This text is too dark to read
</p>
```

**After (CORRECT)**:
```html
<!-- Dark text on light background -->
<p style="color: #333333; background: white;">
  This text has excellent contrast
</p>

<!-- Light text on dark background -->
<p style="color: white; background: #1a1a1a;">
  This text is easy to read
</p>

<!-- Using CSS classes (better practice) -->
<style>
  .readable-text {
    color: #222;
    background: #fff;
  }
</style>
<p class="readable-text">Clear, professional text</p>
```

**Minimum Contrast Ratios**:
- **Normal text**: 4.5:1 contrast ratio minimum
- **Large text** (18pt+ or 14pt+ bold): 3:1 contrast ratio minimum
- **Best practice**: Aim for 7:1 for excellent readability

**Testing Contrast**:
Use WebAIM Contrast Checker (works offline if downloaded):
1. Enter your text color
2. Enter your background color
3. Check if it passes AA (minimum) and AAA (best) standards

---

## Improving Your Score: A Systematic Approach

### Step 1: Run Initial Audit

Before making any changes:
1. Run a Lighthouse audit
2. Take a screenshot of your score
3. Save a copy of your HTML file (as backup)
4. Note your starting score

### Step 2: Prioritize Issues by Impact

Look at your Lighthouse report and group issues:

**Fix First - High Impact**:
- Missing alt text on images (usually worth 10-20 points)
- Form labels missing (worth 5-15 points)
- Poor color contrast (worth 5-10 points)
- Empty links or buttons (worth 5-10 points)

**Fix Second - Medium Impact**:
- Heading order problems (worth 3-7 points)
- Missing ARIA labels (worth 2-5 points)
- HTML language attribute (worth 1-3 points)

**Fix Last - Low Impact**:
- Link names could be more descriptive (worth 1-2 points)
- Meta tag improvements (worth 0-1 points)

### Step 3: Fix Issues One Category at a Time

**Don't try to fix everything at once.** Use this workflow:

1. **Pick One Issue Type** (example: missing alt text)
2. **Fix All Instances** of that issue in your code
3. **Save Your File**
4. **Run Lighthouse Again** to see improvement
5. **Move to Next Issue Type**

This approach:
- Shows clear progress (watch your score go up)
- Prevents overwhelming yourself
- Helps you learn patterns
- Makes it easier to undo if something breaks

### Step 4: When to Use ARIA vs Semantic HTML

**Use Semantic HTML First (Preferred)**:
```html
<!-- Use native HTML elements when possible -->
<button>Click Me</button>  <!-- NOT <div onclick="..."> -->
<nav>...</nav>             <!-- NOT <div class="nav"> -->
<main>...</main>           <!-- NOT <div id="main"> -->
<label>...</label>         <!-- NOT <span>...</span> -->
```

**Use ARIA Only When Necessary**:
```html
<!-- Use ARIA when semantic HTML isn't enough -->
<button aria-label="Close dialog">×</button>
<div role="alert" aria-live="polite">Form submitted!</div>
<a href="/" aria-current="page">Home</a>
```

**ARIA Rules**:
1. No ARIA is better than bad ARIA
2. Semantic HTML is better than ARIA
3. ARIA doesn't change functionality (only description)
4. Test with a screen reader if possible

### Step 5: Re-Test Until You Hit 90+

After fixing each category:
1. Save your file
2. Refresh the page in Chrome
3. Run Lighthouse again
4. Compare scores

**If your score isn't improving**:
- Check that you saved the file
- Make sure you refreshed the page
- Verify your fixes are actually in the code
- Look for console errors in DevTools

**Target**: Keep fixing issues until you reach 90+

### Step 6: Resources for Learning More

**Offline-Accessible Resources**:
- Chrome DevTools built-in suggestions (click "Learn more" in Lighthouse)
- MDN Web Docs (download for offline use)
- WAVE browser extension (works offline)

**When You Have Internet**:
- WebAIM articles (webaim.org)
- W3C WCAG guidelines (w3.org/WAI)
- A11y Project checklist (a11yproject.com)

---

## Practice Exercise: Audit and Fix Your Portfolio

### Objective
Take a website with accessibility problems and improve it to a 90+ score.

### Setup

1. Open the practice file: `portfolio-accessibility-starter.html`
   - This file has intentional accessibility issues
   - Initial score should be around 60-70

2. Run your first audit:
   - Open file in Chrome
   - Open DevTools (F12)
   - Go to Lighthouse tab
   - Check only "Accessibility"
   - Click "Analyze page load"
   - **Write down your starting score**

### Step-by-Step Fixes

Work through these fixes in order:

**Fix 1: Add Alt Text to Images**
- Find all `<img>` tags
- Add descriptive `alt=""` attributes
- Re-run Lighthouse
- **Expected improvement**: +10 to +15 points

**Fix 2: Connect Form Labels**
- Find all `<input>` elements
- Add `id` attributes
- Add matching `<label for="">` elements
- Re-run Lighthouse
- **Expected improvement**: +5 to +10 points

**Fix 3: Fix Link Text**
- Find vague links like "click here"
- Replace with descriptive text
- Add alt text to icon links
- Re-run Lighthouse
- **Expected improvement**: +3 to +7 points

**Fix 4: Correct Heading Order**
- Check heading sequence (h1, h2, h3)
- Fix any skipped levels
- Ensure only one h1
- Re-run Lighthouse
- **Expected improvement**: +2 to +5 points

**Fix 5: Improve Color Contrast**
- Find low-contrast text
- Change colors to meet 4.5:1 ratio
- Test with contrast checker
- Re-run Lighthouse
- **Expected improvement**: +3 to +8 points

### Document Your Progress

Create a simple log:

```
Accessibility Improvement Log
==============================

Starting Score: ___

After Alt Text: ___
- Fixed: 5 images
- Added: descriptive alt attributes

After Form Labels: ___
- Fixed: 3 input fields
- Connected labels with id/for

After Link Text: ___
- Fixed: 4 vague links
- Made all link text descriptive

After Heading Order: ___
- Fixed: heading sequence
- Now properly structured

After Color Contrast: ___
- Fixed: button colors
- Changed text to #333 on white

Final Score: ___
```

### Success Criteria

You've completed this exercise when:
- [ ] Final score is 90 or higher
- [ ] All critical issues resolved
- [ ] You understand why each fix mattered
- [ ] You can explain changes to someone else
- [ ] You saved before/after screenshots

### Challenge: Apply to Your Real Portfolio

Once you've practiced:
1. Run Lighthouse on your actual portfolio
2. Use the same systematic approach
3. Fix issues one category at a time
4. Aim for 95+ on your portfolio
5. Add your Lighthouse score to your README

---

## Troubleshooting Common Problems

### Problem 1: Lighthouse Tab Not Appearing in DevTools

**Symptoms**: Can't find Lighthouse tab in DevTools

**Solutions**:

1. **Update Chrome**:
   - Click three dots → Help → About Google Chrome
   - Let Chrome update
   - Restart browser
   - Lighthouse requires recent Chrome version

2. **Check for >> Arrow**:
   - Look for >> arrows at end of tabs
   - Click to reveal hidden tabs
   - Lighthouse might be hidden

3. **Reset DevTools**:
   - Press F12 to open DevTools
   - Press F1 to open Settings
   - Click "Restore defaults and reload"

4. **Use Lighthouse CI (Alternative)**:
   - Can run from command line if needed
   - `npm install -g @lhci/cli`
   - `lhci autorun --collect.url=file:///path/to/file.html`

### Problem 2: Audit Fails to Run

**Symptoms**: Loading spinner runs but audit never completes, or error message appears

**Solutions**:

1. **Check File Path**:
   - Make sure file is on local drive (not network drive)
   - Path should be simple (no spaces or special characters)
   - Try moving file to Desktop if on external drive

2. **Disable Extensions**:
   - Extensions can interfere with audits
   - Open Chrome in Incognito mode (Ctrl+Shift+N)
   - Incognito disables most extensions
   - Try audit again

3. **Clear Browser Cache**:
   - Press Ctrl+Shift+Delete
   - Check "Cached images and files"
   - Click "Clear data"
   - Reload page and try again

4. **Simplify Your HTML**:
   - If file is very large, test small section first
   - Create simple test file to verify Lighthouse works
   - Then tackle full project

### Problem 3: Score Doesn't Improve After Fixes

**Symptoms**: You fixed issues but score stays the same or goes down

**Common Mistakes**:

1. **Didn't Save File**:
   - Press Ctrl+S to save
   - Check file modified date
   - VS Code shows dot if unsaved

2. **Didn't Refresh Page**:
   - Press Ctrl+R or F5 to refresh
   - Or close and reopen file in Chrome
   - Old version might be cached

3. **Fixed Wrong File**:
   - Make sure you're editing the file Chrome is displaying
   - Check file path in address bar
   - Look for "index.html" vs "index-old.html" confusion

4. **Syntax Error in Fix**:
   - Open DevTools Console tab
   - Look for red error messages
   - Fix any HTML errors
   - Unclosed tags can break entire page

5. **Introduced New Issues**:
   - Compare before/after issues in Lighthouse
   - You might have fixed one problem but created another
   - Example: Adding alt="" when image needs real description

**Debugging Strategy**:
```
1. Run audit → Note score and issues
2. Make ONE small fix
3. Save file (Ctrl+S)
4. Refresh page (Ctrl+R)
5. Run audit again
6. Did score improve? If yes, continue. If no, investigate.
```

### Problem 4: False Positives or Confusing Results

**Symptoms**: Lighthouse flags something as wrong but you think it's correct

**Common Cases**:

1. **Decorative Images Flagged**:
   - Lighthouse can't tell if image is decorative
   - If truly decorative, use `alt=""`
   - If informative, add real description
   - Your judgment matters here

2. **ARIA Used Correctly But Flagged**:
   - Lighthouse has limits on ARIA testing
   - Double-check ARIA spec if you used advanced patterns
   - When in doubt, prefer semantic HTML

3. **Color Contrast on Gradients**:
   - Lighthouse tests single colors
   - Gradients might show false positive
   - Use contrast checker on lightest text area
   - Manually verify readability

4. **Third-Party Content**:
   - If using external widgets (like embedded maps)
   - You can't fix their accessibility
   - Note in documentation what's outside your control

**When to Ignore**:
- Very rarely, Lighthouse is wrong
- If confident in your solution, document why you disagree
- Show to instructor or experienced developer for second opinion
- Never ignore issues just because they're hard to fix

### Problem 5: Score of 89 (So Close!)

**Symptoms**: Stuck at 89, can't quite reach 90

**Strategies**:

1. **Look at Passed Audits**:
   - Click to expand passed checks
   - Some might have warnings in notes
   - Fix warnings to gain extra points

2. **Check Manual Checks**:
   - Lighthouse can't test everything automatically
   - Read "Additional items to manually check"
   - These might reveal quick wins

3. **Review All Warnings**:
   - Orange warnings still lower score
   - Each one fixed adds 1-2 points
   - Don't ignore warnings

4. **Validate HTML**:
   - Run through W3C validator
   - Fix any HTML errors
   - Valid HTML often scores higher

5. **Add Language Attribute**:
   - `<html lang="en">`
   - Simple fix, sometimes worth 2-3 points

---

## Checklist: Before Submitting Portfolio

Use this checklist to verify your portfolio is ready:

### Accessibility Audit
- [ ] Lighthouse accessibility score is 90+
- [ ] All images have appropriate alt text
- [ ] All form inputs have labels
- [ ] All links have descriptive text
- [ ] Headings are in proper order (h1, h2, h3)
- [ ] Color contrast meets 4.5:1 minimum
- [ ] Page has `<html lang="en">`
- [ ] Only one `<h1>` per page
- [ ] No console errors in DevTools

### Testing
- [ ] Tested in Chrome
- [ ] Can navigate site with Tab key only
- [ ] All functionality works without mouse
- [ ] Text is readable at 200% zoom
- [ ] Screenshots of Lighthouse report saved

### Documentation
- [ ] README mentions accessibility score
- [ ] Screenshots show audit results
- [ ] Notes explain any remaining issues

### Professional Standards
- [ ] Would be comfortable showing employer
- [ ] Meets industry accessibility standards
- [ ] Demonstrates care for all users
- [ ] Shows understanding of web standards

---

## Next Steps: Making Accessibility a Habit

### During Development
- **Add alt text** as you add images (not later)
- **Use semantic HTML** from the start (not divs for everything)
- **Test with Tab key** frequently (not just mouse)
- **Check contrast** before finalizing colors

### Before Every Commit
- Run quick Lighthouse audit
- Fix any new issues immediately
- Keep score above 90 always

### Professional Practice
- Accessibility isn't optional - it's professional
- Employers expect 90+ scores
- $65K+ jobs require accessibility knowledge
- Make it part of your standard workflow

### Resources to Bookmark
- WebAIM WCAG Checklist
- MDN Accessibility Guide
- Chrome DevTools Accessibility Features
- WAVE Browser Extension

**Remember**: Every website you build should be accessible from Day 1. Don't treat accessibility as a final step - build it in from the beginning. This is what separates professional developers from beginners.

---

## Summary

**Key Takeaways**:

1. **Lighthouse is built into Chrome** - free, offline, professional tool
2. **Target score is 90+** - this is the professional standard
3. **Fix high-impact issues first** - alt text, labels, contrast
4. **Use semantic HTML** - better than ARIA when possible
5. **Test as you build** - don't wait until the end
6. **Accessibility helps everyone** - not just people with disabilities
7. **Employers require this skill** - crucial for $65K+ jobs

**Your Workflow**:
1. Build feature
2. Run Lighthouse
3. Fix issues immediately
4. Keep score above 90
5. Repeat for every project

**Professional Developer Mindset**:
"I build websites that work for everyone, meet legal standards, and demonstrate professional quality. My Lighthouse scores prove it."

Now you have the skills to make every website you build accessible and professional. Use this guide as reference whenever you need to run audits or fix accessibility issues.
