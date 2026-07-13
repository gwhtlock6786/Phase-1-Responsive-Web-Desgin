# HTML Verification Checklist - Day 2

**Phase 1 Week 1 Day 2 - Instructor Assessment Tool**

Use this checklist during formative assessment checkpoints to quickly verify student progress and identify common issues.

---

## Checkpoint Schedule

| Time | Checkpoint | Focus Area |
|------|------------|------------|
| 02:30:00 | Checkpoint 1 | HTML Structure |
| 03:00:00 | Checkpoint 2 | Semantic Elements |
| 05:00:00 | Checkpoint 3 | Content Completion |
| 05:30:00 | Checkpoint 4 | Browser Display |

---

## Checkpoint 1: HTML Structure (02:30:00)

**Goal**: Verify students created valid HTML5 document structure

### Quick Visual Scan

Walk around and look at screens for these elements:

**What to Look For**:
```html
<!DOCTYPE html>  ← First line
<html lang="en"> ← Second line
<head>           ← Head section
  <meta charset="UTF-8">
  <title>Something</title>
</head>
<body>           ← Body section

</body>
</html>          ← Last line
```

---

### Student-by-Student Checklist

For each student, verify:

- [ ] **DOCTYPE present**: `<!DOCTYPE html>` is the VERY FIRST line
- [ ] **HTML tag**: Has `<html lang="en">` after DOCTYPE
- [ ] **Head section**: Has `<head>` with `<meta charset>` and `<title>`
- [ ] **Title meaningful**: Title says something like "[Name] - Bio" not "My Page"
- [ ] **Body section**: Has `<body>` tags
- [ ] **Closing tags**: Has `</body>` and `</html>` at end
- [ ] **No content in head**: Nothing visible (like `<h1>`) is in head section
- [ ] **File saved**: File is named `index.html` (not index.txt or index.html.txt)

---

### Common Errors at This Stage

#### Error: Missing DOCTYPE
**What it looks like**: Code starts with `<html>` instead of `<!DOCTYPE html>`

**Student symptom**: "My page looks weird"

**Quick fix**: Tell student to add `<!DOCTYPE html>` as the very first line

**Prevent future**: Emphasize DOCTYPE must be first, always

---

#### Error: Content in `<head>` instead of `<body>`
**What it looks like**:
```html
<head>
  <title>My Page</title>
  <h1>Welcome!</h1>  ← WRONG PLACE
</head>
```

**Student symptom**: "My heading doesn't show up"

**Quick fix**: Move all visible content (h1, p, etc.) into `<body>` section

**Prevent future**: Explain head = info ABOUT page, body = visible content

---

#### Error: Forgot closing tags
**What it looks like**: Missing `</body>` or `</html>` at end

**Student symptom**: "VS Code shows errors" or "Something looks off"

**Quick fix**: Add closing tags at the end in reverse order

**Prevent future**: Teach "what opens must close"

---

#### Error: Wrong file extension
**What it looks like**: File saved as `index.html.txt` or `index.txt`

**Student symptom**: "Browser shows HTML code instead of webpage"

**Quick fix**: File → Save As → change to `.html` extension only

**Prevent future**: Show how to reveal file extensions in file explorer

---

### Quick Assessment Questions

Ask students randomly:

1. "Point to your DOCTYPE declaration"
2. "What goes in the head section?"
3. "What goes in the body section?"
4. "Show me where your title tag is"

**Expected answers**:
1. Should point to first line `<!DOCTYPE html>`
2. "Information about the page - title, meta tags"
3. "Everything visitors see"
4. Should point to `<title>` inside `<head>`

---

## Checkpoint 2: Semantic Elements (03:00:00)

**Goal**: Verify proper use of semantic HTML elements

### Quick Visual Scan

Look for these semantic structures on student screens:

```html
<body>
  <header>     ← Present?
    <h1>Name</h1>
  </header>

  <main>       ← Present?
    <section>  ← At least one?
      <h2>Title</h2>
    </section>
  </main>

  <footer>     ← Present?
    <p>Contact</p>
  </footer>
</body>
```

---

### Student-by-Student Checklist

For each student, verify:

- [ ] **Has `<header>`**: Contains name and intro
- [ ] **Header has `<h1>`**: Student's name or main title is in `<h1>` tag
- [ ] **Has `<main>`**: Main content is wrapped in `<main>` tags
- [ ] **Only ONE `<main>`**: Not multiple main tags (common mistake)
- [ ] **Has `<section>` tags**: At least 2-3 sections inside main
- [ ] **Sections have headings**: Each section has an `<h2>` or `<h3>`
- [ ] **Has `<footer>`**: Bottom section with contact info
- [ ] **Proper nesting**: Tags open and close in correct order
- [ ] **Indentation**: Code is indented to show structure

---

### Common Errors at This Stage

#### Error: Using `<div>` instead of semantic tags
**What it looks like**:
```html
<div class="header">  ← Should be <header>
  <h1>Name</h1>
</div>
```

**Student symptom**: Code works but isn't semantic

**Quick fix**: Replace `<div>` with appropriate semantic tag

**Prevent future**: Explain why semantic tags are better (accessibility, SEO, clarity)

---

#### Error: Multiple `<main>` tags
**What it looks like**:
```html
<main>
  <section>First</section>
</main>
<main>  ← SECOND MAIN (not allowed)
  <section>Second</section>
</main>
```

**Student symptom**: HTML validator shows error

**Quick fix**: Keep only ONE `<main>`, put multiple sections inside it

**Prevent future**: Emphasize "only one main per page" rule

---

#### Error: Sections without headings
**What it looks like**:
```html
<section>
  <p>Some content...</p>  ← No heading
</section>
```

**Student symptom**: Code works but poor structure

**Quick fix**: Add `<h2>` or `<h3>` at top of each section

**Prevent future**: Explain sections should describe their topic with heading

---

#### Error: Wrong nesting order
**What it looks like**:
```html
<section>
  <h2>Title</section>  ← Closed section before h2
</h2>
```

**Student symptom**: Layout looks broken

**Quick fix**: Close tags in reverse order (last opened, first closed)

**Prevent future**: Teach proper nesting with indentation

---

### Quick Assessment Questions

Point to student's code and ask:

1. "What does the `<header>` tag contain?" (Expect: name, intro, top section)
2. "How many `<main>` tags should a page have?" (Expect: one)
3. "What's inside your `<section>` tags?" (Expect: related content with heading)
4. "Show me your `<footer>`" (Should point to bottom section)

---

## Checkpoint 3: Content Completion (05:00:00)

**Goal**: Verify bio page has required content with appropriate tags

### Required Content Checklist

For each student, verify their bio page includes:

- [ ] **Name**: In `<h1>` tag in header
- [ ] **Subtitle/role**: In `<p>` tag in header (e.g., "Future Web Developer")
- [ ] **About section**: `<section>` with `<h2>About Me</h2>` and bio paragraph
- [ ] **Background section**: `<section>` with list of experience/skills
- [ ] **Unordered list**: At least one `<ul>` with 3+ `<li>` items
- [ ] **Ordered list**: At least one `<ol>` with 3+ `<li>` items (like goals)
- [ ] **Emphasis**: Used `<strong>` at least 3 times for important words
- [ ] **Contact info**: Email/phone in footer
- [ ] **Real content**: Not placeholder text like "text goes here"
- [ ] **No spelling errors**: Content is proofread

---

### Content Quality Check

Look for these quality indicators:

**Good Content** (what you want to see):
```html
<section>
  <h2>About Me</h2>
  <p>Hi! I'm Maria Rodriguez. I'm a student at Persevere learning
  web development. I have 5 years of experience in customer service
  and restaurant management. I'm excited to transition into tech!</p>
</section>
```

**Poor Content** (needs improvement):
```html
<section>
  <h2>About</h2>
  <p>text about me goes here</p>  ← Placeholder, not real
</section>
```

---

### Common Errors at This Stage

#### Error: Still has placeholder text
**What it looks like**: "Write your bio here", "text goes here", "Lorem ipsum"

**Student symptom**: Content is template placeholder, not personalized

**Quick fix**: Ask student to replace with real information about themselves

**Prevent future**: Emphasize personalizing content is part of requirements

---

#### Error: Lists not formatted correctly
**What it looks like**:
```html
<section>
  <h2>My Skills</h2>
  Customer service
  Restaurant work
  Team leadership
</section>
```

**Student symptom**: Skills listed as plain text, not in `<ul>` tags

**Quick fix**:
```html
<ul>
  <li>Customer service</li>
  <li>Restaurant work</li>
  <li>Team leadership</li>
</ul>
```

**Prevent future**: Show example of properly formatted lists

---

#### Error: Not using `<strong>` for emphasis
**What it looks like**: All text is regular weight, nothing emphasized

**Student symptom**: Requirements not met (need 3+ `<strong>` uses)

**Quick fix**: Ask student to identify 3 important words/phrases and wrap in `<strong>` tags

**Prevent future**: Show examples of what to emphasize

---

#### Error: No contact information
**What it looks like**: Footer is empty or missing email/phone

**Student symptom**: Requirements not met

**Quick fix**: Add `<p>` with email and/or phone in footer

**Prevent future**: Remind students footer should have contact info

---

### Quick Assessment Questions

1. "Tell me about your About section - what did you write?" (Check if thoughtful)
2. "Show me your unordered list" (Verify `<ul>` with `<li>` items)
3. "Show me your ordered list" (Verify `<ol>` with numbered items)
4. "Which words did you make `<strong>`?" (Check for emphasis usage)

---

## Checkpoint 4: Browser Display (05:30:00)

**Goal**: Verify HTML displays correctly when opened in browser

### Display Verification Steps

For each student:

1. **Ask student to open file in browser**:
   - Right-click in VS Code → "Open with Live Server"
   - OR drag index.html to browser window
   - OR File → Open in browser

2. **Verify browser displays content**:
   - Can you see the student's name?
   - Can you see all sections?
   - Can you see lists with bullets/numbers?
   - Can you see bold text (`<strong>` working)?

3. **Check browser tab title**:
   - Does tab show the `<title>` content?
   - Is title meaningful (not "My Page")?

---

### Student-by-Student Checklist

- [ ] **File opens in browser**: No errors opening
- [ ] **Content displays**: Can see all text on page
- [ ] **Headings sized correctly**: `<h1>` is biggest, `<h2>` smaller, etc.
- [ ] **Lists formatted**: Bullets or numbers show for lists
- [ ] **Bold text works**: Words in `<strong>` tags are bold
- [ ] **No HTML code visible**: Page shows formatted content, not raw tags
- [ ] **Title in tab**: Browser tab shows meaningful title
- [ ] **No console errors**: Press F12 → Console tab shows no red errors

---

### Common Errors at This Stage

#### Error: Browser shows HTML code instead of webpage
**What it looks like**: Page displays `<h1>Welcome</h1>` as text

**Student symptom**: "I see the tags on my page"

**Likely cause**: File saved as `.txt` instead of `.html`

**Quick fix**: File → Save As → make sure extension is `.html`

**Prevent future**: Double-check file extension before opening

---

#### Error: Page is blank
**What it looks like**: Browser opens but shows nothing

**Student symptom**: "My page is blank"

**Likely causes**:
1. All content in `<head>` instead of `<body>`
2. File not saved before opening
3. Opened wrong file

**Quick fix**:
1. Check content is in `<body>` section
2. Save file (Ctrl+S), refresh browser (F5)
3. Verify correct file path

**Prevent future**: Remind to save before testing

---

#### Error: Lists don't have bullets/numbers
**What it looks like**: List items show as regular paragraphs

**Student symptom**: "My list doesn't look like a list"

**Likely causes**:
1. Used `<li>` without `<ul>` or `<ol>` parent
2. Typo in tag name

**Quick fix**: Verify `<li>` tags are inside `<ul>` or `<ol>` tags

**Prevent future**: Show correct list structure

---

#### Error: Some content missing from display
**What it looks like**: Only part of page shows in browser

**Student symptom**: "Part of my page disappeared"

**Likely cause**: Missing closing tag somewhere (broke HTML structure)

**Quick fix**:
1. Ask chatPCC to validate HTML
2. OR use VS Code's HTML validation
3. Find and fix unclosed tag

**Prevent future**: Check for red squiggles in VS Code

---

### Browser Testing Checklist

Have student demonstrate:

1. **Open browser DevTools**: Press F12
2. **Check Console tab**: No red errors
3. **Check Elements tab**: Can inspect HTML structure
4. **Refresh test**: F5 refreshes page with latest changes
5. **Title visible**: Browser tab shows correct title

---

## End-of-Class Submission Verification (06:00:00)

Before students submit to Moodle, quickly verify:

### Final Checklist

- [ ] HTML file is named `index.html`
- [ ] File is in correct folder: `Phase-1/Week-1/Day-2/`
- [ ] Valid HTML5 structure (DOCTYPE, html, head, body)
- [ ] All 5+ semantic elements present (header, main, section, footer, etc.)
- [ ] Real personal content (not placeholders)
- [ ] Displays correctly in browser
- [ ] Screenshot taken of browser display
- [ ] Both files ready for Moodle upload (HTML file + screenshot)

---

## Common Student Questions & Answers

**Q: "Do I need to have an image?"**
A: Not required for Day 2. You can add one if you want, but focus on text content today.

**Q: "How many sections do I need?"**
A: Minimum 3 sections. Most students have: About, Background, Goals.

**Q: "Can I add extra stuff?"**
A: Yes! If you finish early, add more sections, try different tags, experiment.

**Q: "My tags are red in VS Code - is that bad?"**
A: Depends. Red underline = error (missing closing tag, typo). Red color = fine (just syntax highlighting).

**Q: "Does spelling count?"**
A: Yes. Professional developers proofread their content. Run spellcheck!

---

## Instructor Notes

### Time Management

- **Checkpoint 1** (02:30): Should take 5-7 minutes to check all students
- **Checkpoint 2** (03:00): Should take 7-10 minutes (more complex verification)
- **Checkpoint 3** (05:00): Should take 5-7 minutes (quick content scan)
- **Checkpoint 4** (05:30): Should take 5-10 minutes (browser testing)

**If behind schedule**: Focus on students who are struggling, spot-check others

**If ahead of schedule**: Give detailed feedback, suggest improvements

---

### Student Progress Tracking

Use this quick notation system during walkaround:

- ✅ = On track, no issues
- ⚠️ = Minor issue, addressed quickly
- ❌ = Major issue, needs significant help
- 👀 = Watch this student next checkpoint

**After class**: Note which students need extra support tomorrow

---

### Red Flags to Watch For

**Student is stuck/frustrated**:
- Not asking questions
- Staring at screen without typing
- Excessive sighing or head-holding
- **Action**: Check in, offer help

**Student way ahead**:
- Finished all requirements early
- Appears bored
- **Action**: Give stretch goals, ask to help classmate

**Student way behind**:
- Still on Checkpoint 1 structure when class is at Checkpoint 3
- Missing multiple requirements
- **Action**: Simplify requirements, provide more guidance, pair with stronger student

---

## Version Info

**Version**: 1.0
**Created**: 2025-11-06
**Phase 1 Week 1 Day 2 Materials**
