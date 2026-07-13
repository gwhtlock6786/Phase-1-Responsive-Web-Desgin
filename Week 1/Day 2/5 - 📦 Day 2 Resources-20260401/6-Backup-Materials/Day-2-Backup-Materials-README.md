# Day 2 Backup Materials & Emergency Plans

**Phase 1 Week 1 Day 2 - Instructor Emergency Reference**

This document outlines backup materials and contingency plans for when technology fails during Day 2 HTML instruction.

---

## USB Backup Materials Checklist

Instructors should have these materials on a USB drive BEFORE class starts:

### Essential Files
- [ ] **HTML Templates**
  - `bio-page-starter.html` (starter template with structure)
  - `bio-page-complete.html` (complete example for demonstration)
  - `minimal-template.html` (bare minimum structure)

- [ ] **Example Files**
  - `example-restaurant-page.html` (restaurant website example)
  - `example-bio-1.html`, `example-bio-2.html`, `example-bio-3.html` (three different student bio examples)

- [ ] **HTML Tag Reference**
  - `HTML-Tags-Reference-Day-2.pdf` (printable cheat sheet)
  - `Semantic-HTML-Guide-Day-2.pdf` (semantic elements guide)
  - `HTML-Document-Structure-Diagram.pdf` (structure visual)

- [ ] **Images for Student Use**
  - `placeholder-profile.jpg` (generic profile image)
  - `placeholder-1.jpg` through `placeholder-5.jpg` (generic images students can use)

### Offline Documentation
- [ ] **HTML5 Documentation** (offline copy)
  - Basic HTML elements reference
  - Semantic HTML guide
  - Common attributes reference

- [ ] **Troubleshooting Guide**
  - Common HTML errors and fixes
  - Browser compatibility notes
  - VS Code tips and shortcuts

---

## Technology Failure Scenarios & Solutions

### Scenario 1: chatPCC/Ollama Server Down

**Symptoms**:
- Students can't access http://localhost:11434
- AI queries return errors
- Connection refused messages

**Impact**: Students lose AI assistance for learning and debugging

**Backup Plan A: Printed Reference Materials** (10 minutes setup)

1. **Distribute printed materials**:
   - HTML tag reference cheatsheet (1 per student)
   - Semantic HTML guide (1 per pair)
   - HTML structure diagram (post on wall)

2. **Adjust instruction approach**:
   - Instructor becomes "human AI" - answer questions directly
   - Increase pair programming time (students help each other)
   - More instructor-led examples

3. **Alternative resources**:
   - VS Code IntelliSense (built-in hints)
   - Classmate collaboration (pair/group work)
   - Whiteboard explanations

**Backup Plan B: Switch to Group Learning** (if extended outage)

1. **Form groups of 3-4 students**
2. **Give each group printed examples to study together**
3. **Have groups present findings to class**
4. **Instructor provides answers to group questions**

**Student Communication**:
> "The AI server is temporarily down, but don't worry! You have printed reference guides, and I'm here to answer questions just like an AI would. You can also help each other - that's how professional developers work!"

---

### Scenario 2: Live Server Extension Not Working

**Symptoms**:
- Right-click "Open with Live Server" doesn't appear
- Extension shows errors
- Browser doesn't open when activated

**Impact**: Students can't easily preview HTML pages

**Backup Plan: Manual Browser Opening** (5 minutes to teach)

1. **Show alternative methods**:

   **Method 1: Drag and Drop**
   - Locate `index.html` file in File Explorer (Windows) or Finder (Mac)
   - Open browser (Chrome, Firefox, Edge)
   - Drag HTML file into browser window
   - Page displays

   **Method 2: File → Open**
   - Open browser
   - Press Ctrl+O (Cmd+O on Mac) OR File → Open
   - Navigate to HTML file
   - Click "Open"
   - Page displays

   **Method 3: Right-click in File Explorer**
   - Right-click `index.html` in File Explorer/Finder
   - "Open with" → Choose browser
   - Page displays

2. **Teach manual refresh**:
   - Make change in VS Code
   - Save (Ctrl+S)
   - Switch to browser
   - Press F5 (or Ctrl+R / Cmd+R) to refresh
   - See updated page

3. **Update workflow for students**:
   - Save → Switch to browser → Refresh
   - Repeat after each change

**Student Communication**:
> "Live Server isn't working right now, but we can still test our pages! Here are three other ways to open your HTML file in a browser. It just means one extra step - you'll refresh the browser manually instead of it refreshing automatically."

---

### Scenario 3: Internet Completely Down

**Symptoms**:
- No internet connectivity
- Can't access any online resources
- Local servers still work (chatPCC/Ollama if local)

**Impact**: Can't access online documentation, videos, or external resources

**Backup Plan: Fully Offline Lesson** (already planned for Tier 2)

**Good News**: Day 2 is designed to work 100% offline!

**Resources That Still Work**:
- ✅ VS Code (installed locally)
- ✅ chatPCC/Ollama (running on local server)
- ✅ HTML files (no internet needed)
- ✅ Browser preview (works offline)
- ✅ Printed materials

**Resources That Don't Work**:
- ❌ Moodle (can't submit - delay until tomorrow)
- ❌ Online HTML validators (use chatPCC instead)
- ❌ External links in lessons

**Adjustments Needed**:
1. **Moodle submission**: Students submit tomorrow or via USB
2. **Validation**: Use chatPCC or instructor review instead of W3C validator
3. **Examples**: Use local example files instead of showing live websites

**Student Communication**:
> "The internet is down, but our lesson is designed to work offline! Everything you need is on your computer. The only change is you'll submit your work tomorrow instead of today."

---

### Scenario 4: Projector Failure

**Symptoms**:
- Projector won't turn on
- Cable connection issues
- Display won't appear

**Impact**: Can't show code examples on screen

**Backup Plan: Alternative Teaching Methods**

**Option A: Whiteboard Code** (low-tech but effective)

1. **Write HTML structure on whiteboard**:
```
<!DOCTYPE html>
<html lang="en">
<head>
  <title>Example</title>
</head>
<body>
  <h1>Heading</h1>
  <p>Paragraph</p>
</body>
</html>
```

2. **Color-code with different markers**:
   - Blue: Opening tags
   - Red: Closing tags
   - Green: Content
   - Black: Attributes

3. **Draw structure diagrams** with boxes and arrows

**Option B: Gather Around Instructor Computer**

1. **Students form semicircle around instructor desk**
2. **Take turns showing 3-4 students at a time**
3. **Demonstrate on instructor screen**
4. **Students return to seats to try it themselves**

**Option C: Printed Handouts**

1. **Distribute printed code examples** (from USB)
2. **Students follow along from paper**
3. **Type examples from printouts**

**Student Communication**:
> "The projector isn't working, but we'll adapt! I'll write code examples on the whiteboard, and you can also gather around my computer in small groups to see examples up close."

---

### Scenario 5: Student Computer Crashes/Freezes

**Symptoms**:
- Student's computer frozen
- VS Code won't open
- Files won't save

**Impact**: Individual student loses work time

**Backup Plan: Student Recovery**

**Immediate Actions**:

1. **Restart computer** (2-3 minutes)
   - Save any open work if possible
   - Restart
   - Reopen VS Code

2. **Check for auto-saved work**:
   - VS Code auto-saves to temp folder
   - File → Open Recent
   - Look for unsaved files

3. **If work is lost** (worst case):
   - Pair student with working partner
   - Share screen/work together
   - Student can catch up or restart fresh

4. **If multiple reboots needed**:
   - Student works on paper (write HTML by hand)
   - Type it up when computer working
   - Provides different learning modality

**Prevention**:
- Remind students to save frequently (Ctrl+S)
- Enable VS Code auto-save: File → Auto Save

**Student Communication**:
> "Computer issues happen to all developers! Restart your computer, and we'll recover your work from auto-save. If that doesn't work, you can pair with [partner name] or start fresh - you'll type it faster the second time anyway!"

---

## Paper-Based Backup Exercises

If multiple technology failures occur, fall back to paper exercises:

### Exercise 1: HTML Tag Matching (15 minutes)

**Materials**: Printed worksheet

**Worksheet Content**:
```
Match the tag to its purpose:
1. <header>       A. Main content area
2. <main>         B. Top section of page
3. <footer>       C. A list item
4. <section>      D. Bottom section
5. <li>           E. Section of content

Answers: 1-B, 2-A, 3-D, 4-E, 5-C
```

---

### Exercise 2: Structure Diagram (20 minutes)

**Materials**: Blank paper, pencils

**Instructions**:
1. Draw boxes to represent HTML structure
2. Label each box with HTML tag
3. Show parent-child relationships with lines
4. Write sample content in each box

**Example Solution**:
```
┌─────────────────────┐
│ <html>              │
│ ┌─────────────────┐ │
│ │ <head>          │ │
│ │  <title>        │ │
│ └─────────────────┘ │
│ ┌─────────────────┐ │
│ │ <body>          │ │
│ │  <header>       │ │
│ │  <main>         │ │
│ │  <footer>       │ │
│ └─────────────────┘ │
└─────────────────────┘
```

---

### Exercise 3: Spot the Errors (15 minutes)

**Materials**: Printed HTML with intentional errors

**Sample Worksheet**:
```html
<html>
<head>
  <title>My Page
</head>
<body>
  <h1>Welcome to my page</h1>
  <p>This is a paragraph</body>
</html>

Find 4 errors:
1. ___________________
2. ___________________
3. ___________________
4. ___________________

Answers:
1. Missing <!DOCTYPE html>
2. <title> tag not closed
3. Missing lang="en" in <html>
4. <p> tag not closed before </body>
```

---

### Exercise 4: Write HTML by Hand (30 minutes)

**Materials**: Lined paper, pencils

**Instructions**:
1. Write complete HTML page structure by hand
2. Include: header, main with 2 sections, footer
3. Add personal bio content
4. Check for proper opening/closing tags
5. Partner reviews for errors

**Benefits**:
- Slows down to think about structure
- Catches closing tag errors
- Reinforces syntax memorization
- No technology dependency

**After technology restored**:
- Students type their handwritten HTML
- Faster than writing from scratch
- Reinforces learning through repetition

---

## Emergency Lesson Plan Pivot

If MAJOR technology failures occur (multiple systems down, extended outage):

### Pivot to Conceptual Learning (90 minutes)

**Hour 1: HTML Theory & History** (60 min)

1. **Whiteboard Teaching**:
   - History of HTML
   - Why HTML was created
   - How browsers read HTML
   - Real-world HTML use cases

2. **Class Discussion**:
   - "What websites do you visit most?"
   - "What would those look like in HTML structure?"
   - Draw website structures on board together

3. **Paper Exercise**: Structure diagrams (see above)

**Hour 2: Offline Practice** (30 min)

1. **Write HTML by hand** (see Exercise 4 above)
2. **Peer review**: Trade papers, check for errors
3. **Class presentation**: Share what you wrote

**When Technology Restored**:
- Type up handwritten HTML
- Test in browser
- Complete original lesson objectives

---

## USB Contents Organization

Organize your backup USB like this:

```
Day-2-Backup-USB/
├── templates/
│   ├── bio-page-starter.html
│   ├── bio-page-complete.html
│   └── minimal-template.html
├── examples/
│   ├── example-restaurant-page.html
│   ├── example-bio-1.html
│   ├── example-bio-2.html
│   └── example-bio-3.html
├── images/
│   ├── placeholder-profile.jpg
│   └── placeholder-1.jpg through placeholder-5.jpg
├── reference/
│   ├── HTML-Tags-Reference-Day-2.pdf
│   ├── Semantic-HTML-Guide-Day-2.pdf
│   └── HTML-Document-Structure-Diagram.pdf
├── worksheets/
│   ├── tag-matching-exercise.pdf
│   ├── spot-errors-worksheet.pdf
│   └── structure-diagram-blank.pdf
└── documentation/
    ├── html5-elements-reference.pdf
    └── troubleshooting-guide.pdf
```

---

## Pre-Class Technology Verification

**15 minutes before class starts**, verify:

### Instructor Equipment
- [ ] Projector working and connected
- [ ] Instructor computer displays on screen
- [ ] Internet connection (if available)
- [ ] USB backup drive accessible
- [ ] Printed materials ready

### Server Infrastructure
- [ ] chatPCC/Ollama server running
- [ ] Test query: "Explain HTML structure"
- [ ] Response time acceptable (<3 seconds)
- [ ] All student computers can access server

### Student Workstations (spot check 3-5 computers)
- [ ] VS Code opens without errors
- [ ] Live Server extension installed
- [ ] Can create and save HTML files
- [ ] Browser opens properly
- [ ] Can access chatPCC interface

### Backup Materials
- [ ] USB drive plugged in and accessible
- [ ] Printed cheatsheets (1 per student + extras)
- [ ] Whiteboard markers working (multiple colors)
- [ ] Paper and pencils available

---

## Communication Templates

### Announcement: Minor Tech Issue

> "We have a small technical issue with [system], but don't worry! We have backup plans. Here's what we'll do instead: [explain alternative]. This is actually great practice - professional developers always have backup plans when technology fails!"

### Announcement: Extended Outage

> "We're experiencing extended technical difficulties with [systems]. This is a perfect opportunity to practice adaptive problem-solving - an essential developer skill! We're going to [explain alternative lesson plan]. You'll still learn HTML today, just through a different method. Ready? Let's adapt!"

### Student Encouragement

> "Technology problems happen to everyone, even experienced developers at big companies like Google! The important skill is staying calm and finding alternatives. You're doing great by staying flexible!"

---

## Post-Incident Recovery

After technology is restored:

1. **Assess student progress**: Where did lesson stop?
2. **Quick catchup**: Summarize what was missed
3. **Technology test**: Verify everything works
4. **Resume lesson**: Continue from recovery point
5. **Extended time**: Offer extra time to complete work if needed
6. **Follow-up**: Check in with students tomorrow

**If close to end of day**:
- Finish what you can
- Extend deadline to tomorrow morning
- Students can work during individual project time tomorrow

---

## Lessons Learned Documentation

After any technology failure, document:

**What happened**:
[Describe the incident]

**How long it lasted**:
[Duration of outage]

**Backup plan used**:
[Which contingency plan was activated]

**What worked well**:
[Successful strategies]

**What to improve**:
[Better preparation for next time]

**Student impact**:
[How did students handle it? Learning affected?]

**Prevention**:
[How to prevent this specific issue in future]

---

## Essential Supplies Checklist

Keep these on hand for any Day 2 class:

- [ ] USB drive with all backup files
- [ ] Printed HTML reference sheets (30+ copies)
- [ ] Blank paper (100+ sheets)
- [ ] Pencils/pens (30+)
- [ ] Whiteboard markers (multiple colors)
- [ ] Eraser for whiteboard
- [ ] Extra laptop/computer (backup for student computer failure)
- [ ] Ethernet cable (bypass WiFi issues)
- [ ] Phone/tablet (can show examples if projector fails)
- [ ] Student roster with skill levels (for strategic pairing)

---

## Philosophy of Backup Planning

**Key Principle**: Technology WILL fail. Be prepared, not panicked.

**Student Learning Comes First**:
- Students should barely notice disruption
- Alternative methods are opportunities, not obstacles
- Adaptability is a valuable tech skill to model

**Instructor Confidence**:
- Backup plans = confidence = calm students
- Preparation shows professionalism
- Students trust instructors who handle problems smoothly

**Real-World Practice**:
- Production servers go down
- Deployments fail
- Internet outages happen
- Teaching students to adapt = preparing them for reality

---

## Quick Reference: Common Failures

| Failure | First Response | Time to Fix | Alternative |
|---------|----------------|-------------|-------------|
| chatPCC down | Use printed refs | 5-10 min | Instructor as "human AI" |
| Live Server broken | Teach manual open | 2 min | Drag file to browser |
| Internet out | Continue offline | N/A | Already offline-ready |
| Projector broken | Whiteboard | 5 min | Student groups at instructor PC |
| Student PC crash | Restart | 3 min | Pair with working computer |
| Multiple failures | Paper exercises | 30 min | Conceptual learning pivot |

---

## Emergency Contact

**IT Support** (if available):
- Name: ________________
- Phone: ________________
- Email: ________________

**Backup Instructor**:
- Name: ________________
- Phone: ________________

**Facility Manager**:
- Name: ________________
- Phone: ________________

---

**Remember**: Preparation prevents panic. You've got this!

---

**Version**: 1.0
**Created**: 2025-11-06
**Phase 1 Week 1 Day 2 Materials**
