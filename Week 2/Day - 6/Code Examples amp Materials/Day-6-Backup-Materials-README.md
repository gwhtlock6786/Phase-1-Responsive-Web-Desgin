# Day 6 Backup Materials & Emergency Preparedness

**Instructor Emergency Guide for Technology Failures**

**Philosophy**: Technology WILL fail eventually. Be prepared, not panicked. Students learn from watching you handle challenges calmly.

---

## 📦 USB Backup Materials Checklist

**Prepare BEFORE Day 6** and keep on USB drive:

### Code Examples (10 files):
- [ ] `semantic-header-example.html` - Complete header with h1, nav
- [ ] `semantic-main-example.html` - Main with article, section, aside
- [ ] `semantic-footer-example.html` - Footer structure
- [ ] `semantic-complete-page.html` - Full page with all elements
- [ ] `alt-text-examples.html` - 10 images with good alt text
- [ ] `heading-hierarchy-correct.html` - Proper h1-h6 structure
- [ ] `heading-hierarchy-wrong.html` - Common mistakes (for comparison)
- [ ] `aria-label-examples.html` - ARIA labels use cases
- [ ] `div-soup-example.html` - Bad example (no semantics)
- [ ] `validation-errors-example.html` - File with common errors (for teaching validation)

### Reference Guides (4 PDFs - Print and Laminate):
- [ ] Semantic HTML Reference (from `Semantic-HTML-Reference-Day-6.md`)
- [ ] Accessibility Basics Guide (from `Accessibility-Guide-Day-6.md`)
- [ ] Heading Hierarchy Diagram (from `Heading-Hierarchy-Diagram-Day-6.md`)
- [ ] W3C Validator Tutorial (from `W3C-Validator-Guide-Day-6.md`)

### Template File:
- [ ] `semantic-about-page-starter.html` - Blank template with semantic structure comments

### Validation Tutorial:
- [ ] Screenshots of validation process (8-10 screenshots showing step-by-step)
- [ ] Common error messages document (top 10 with fixes)

**Location**: Store USB in instructor desk drawer, accessible within 30 seconds

---

## 🚨 Technology Failure Scenarios

### Scenario 1: chatPCC / Ollama Down

**Detection**:
- Students report "AI not responding"
- Ollama service not running
- Error messages when querying AI

**Immediate Response** (60 seconds):
1. Announce calmly: "chatPCC is temporarily down. We'll use our backup plan."
2. Don't try to fix during class (wastes time, creates anxiety)
3. Switch to backup teaching methods immediately

**Lesson Adjustment**:
- **Use printed reference guides** instead of AI
  - Hand out Semantic HTML Reference sheets
  - Hand out Accessibility Guide sheets
- **Peer teaching** method:
  - Pair students: one explains semantic elements, other listens
  - Rotate: second student explains accessibility features
- **Instructor-led debugging**:
  - Students raise hands for help instead of asking AI
  - Create "help queue" on whiteboard (student names)
  - Address top questions with whole class (if many have same question)
- **More examples from instructor**:
  - Live code additional examples on projector
  - Walk through code line-by-line with explanations

**Student Communication**:
> "Our AI assistant is temporarily offline, which happens sometimes in technology. The good news? You have printed reference guides, you have each other, and you have me. We're going to learn the old-fashioned way today—through examples, practice, and helping each other. This is actually a good skill: being able to code even when AI tools aren't available."

**What NOT to Do**:
- ❌ Don't stop teaching to troubleshoot Ollama for 20 minutes
- ❌ Don't show frustration or panic
- ❌ Don't skip the lesson ("We'll do this another day")
- ✅ Adapt confidently and continue teaching

---

### Scenario 2: Live Server Not Working

**Detection**:
- Students can't preview HTML in browser
- "Go Live" button not responding
- Error: "Cannot start Live Server"

**Immediate Response** (30 seconds):
1. "Live Server is having issues. We'll open HTML files directly."
2. Show alternative method on projector

**Lesson Adjustment**:
- **Direct file opening**:
  - File → Open File in browser
  - Or: Drag HTML file to browser window
  - Or: Right-click HTML file → Open With → Browser
- **Manual refresh**:
  - Save file in VS Code
  - Refresh browser manually (F5 or Ctrl+R / Cmd+R)
  - Slightly slower but works fine
- **Advantages** (reframe positively):
  - "This is how developers worked before Live Server existed"
  - "Good to know both methods"
  - "Manual refresh teaches you to save frequently"

**Student Communication**:
> "Live Server isn't working right now, so we'll open HTML files directly in the browser. It's just one extra step: Save your file, then refresh your browser. This is actually how developers coded before automatic refresh tools existed, so you're learning a fundamental skill."

**What NOT to Do**:
- ❌ Don't have students reinstall Live Server extension during class
- ❌ Don't lose 15 minutes troubleshooting
- ✅ Switch to direct file opening immediately

---

### Scenario 3: W3C Validator Unavailable

**Detection**:
- Local validator tool not responding
- HTMLHint extension not showing errors
- Validator server offline

**Immediate Response** (60 seconds):
1. "Validators are temporarily offline. We'll use manual checking."
2. Switch to alternative validation method

**Lesson Adjustment**:
- **VS Code HTML validation extension** (backup):
  - Many students may have basic HTML validation built-in
  - Check Extensions → HTML → Enable basic validation
  - Shows some errors in Problems panel
- **Manual peer review validation**:
  - Pair students: swap computers
  - Checklist-based validation:
    - [ ] All tags closed?
    - [ ] Tags nested correctly (LIFO)?
    - [ ] All images have alt attribute?
    - [ ] ONE h1 per page?
    - [ ] Heading levels don't skip (h1→h2→h3, not h1→h4)?
  - Partners initial checklist when verified
- **Instructor spot-checks**:
  - Quickly scan 3-5 students' HTML on projector
  - Point out any errors as teaching examples
  - "Let's look at Maria's HTML together—I see one error on line 15..."
- **Defer full validation**:
  - "We'll do full validation tomorrow when the tool is back online"
  - Students must have "probably valid" HTML today
  - Full validation becomes Day 7 warm-up activity

**Student Communication**:
> "The validation tools are offline today, which gives us a great opportunity to practice MANUAL code review—a critical skill. You're going to check each other's code using a checklist, just like professional developers do in code reviews. This teaches you to catch errors WITHOUT tools, which makes you a stronger developer."

**What NOT to Do**:
- ❌ Don't spend class time trying to get validator working
- ❌ Don't skip validation entirely (it's important)
- ✅ Teach manual validation as a valuable skill

---

### Scenario 4: Projector Failure

**Detection**:
- Screen won't display
- Projector not connecting to laptop
- Image distorted or unreadable

**Immediate Response** (30 seconds):
1. "Projector is having issues. We're switching to whiteboard and printed examples."
2. Don't waste time troubleshooting—adapt immediately

**Lesson Adjustment**:
- **Whiteboard coding**:
  - Draw semantic HTML structure with boxes and labels
  - Write HTML code by hand on whiteboard (students can see syntax)
  - Example:
    ```
    ┌─────────────────────────────────┐
    │ <header>                        │
    │   <h1>Restaurant Name</h1>      │
    │ </header>                       │
    └─────────────────────────────────┘

    ┌─────────────────────────────────┐
    │ <nav>                           │
    │   Links to pages                │
    │ </nav>                          │
    └─────────────────────────────────┘
    ```
- **Printed code examples**:
  - Pass around USB code examples (printed)
  - Students follow along with paper copies
  - Annotate examples as you explain
- **Verbal code descriptions**:
  - "Open the angle bracket, type 'header', close the angle bracket"
  - Students type as you dictate
  - Walk around to verify they're following
- **More hands-on practice**:
  - Less lecture, more practice
  - "Open your HTML file and try adding a header element"
  - Individual help while students work

**Student Communication**:
> "The projector isn't working today, so we're going old-school: whiteboard and practice. This is actually great because you'll get MORE hands-on coding time and less watching. Follow my whiteboard examples, then immediately try it yourself in VS Code."

**What NOT to Do**:
- ❌ Don't spend 20 minutes trying cables and settings
- ❌ Don't cancel the lesson
- ✅ Teach confidently without projector (people did this for decades!)

---

### Scenario 5: Student Computer Crash

**Detection**:
- Student reports computer frozen, won't start, or major error
- Blue screen of death (Windows) or kernel panic (Mac)
- Hard drive failure

**Immediate Response** (2 minutes):
1. Stay calm: "Computers crash sometimes. Let's get you working again."
2. Assess severity: Restart possible? Or hardware failure?

**Lesson Adjustment**:
- **Pair programming** (immediate solution):
  - Student shares computer with a partner
  - Both work together on one computer
  - "You're going to pair program today—professional developers do this all the time"
  - Rotate who types every 15 minutes
- **Borrow backup machine** (if available):
  - Many facilities have 1-2 backup computers
  - Student logs into their account (if cloud-based)
  - Retrieves code from Git (if committed) or USB backup
- **Paper-based learning** (worst case):
  - Student does paper exercises (see Paper-Based Backup Exercises below)
  - Writes HTML by hand, learns concepts
  - Types up work tomorrow when computer fixed
  - "Many developers learned by writing code on paper first"

**Student Communication**:
> "[Student name], your computer crashed but that's okay—it happens. You're going to pair program with [partner name] today, which is actually how professional developers work on complex problems. You'll take turns typing. Tomorrow we'll get your computer sorted out or you'll use a backup."

**What NOT to Do**:
- ❌ Don't try to repair the computer during class
- ❌ Don't let student sit idle with nothing to do
- ✅ Get student working (pair programming) within 2 minutes

---

### Scenario 6: Internet Down (for Tier 2 - Partial Internet Dependency)

**Detection**:
- No internet connection for documentation lookups
- Online tools not loading (if any are used)
- Can't access external resources

**Immediate Response** (30 seconds):
1. "Internet is down—this is why we have offline materials."
2. Switch to USB materials immediately

**Lesson Adjustment**:
- **Offline documentation**:
  - Use printed reference guides (USB backup)
  - Zeal/Dash offline docs (if installed)
  - PDF copies of HTML5 specs
- **Local AI only**:
  - Ollama should work (doesn't need internet)
  - chatPCC local models work offline
- **No external lookups**:
  - Students rely on printed materials and instructor
  - "Everything you need is in these guides"
- **Advantages** (reframe):
  - "This teaches you to work in environments with limited connectivity"
  - "Many DOC facilities have restricted internet—you're learning that reality"

**Student Communication**:
> "The internet is down, but guess what? Everything you need is on your computer or in your printed guides. This is actually excellent practice for working in secure environments where internet access is limited. Offline development is a real-world skill."

**What NOT to Do**:
- ❌ Don't stop teaching and wait for internet to come back
- ❌ Don't send students on break hoping it resolves
- ✅ Continue seamlessly with offline materials

---

## 📄 Paper-Based Backup Exercises

If technology completely fails, use these paper-based exercises (print beforehand and keep in folder):

### Exercise 1: Semantic HTML Matching Game

**Materials**: Printed cards (cut out before class)

**Element Cards**:
```
┌────────────┐  ┌────────────┐  ┌────────────┐
│ <header>   │  │ <nav>      │  │ <main>     │
└────────────┘  └────────────┘  └────────────┘

┌────────────┐  ┌────────────┐  ┌────────────┐
│ <article>  │  │ <section>  │  │ <aside>    │
└────────────┘  └────────────┘  └────────────┘

┌────────────┐
│ <footer>   │
└────────────┘
```

**Purpose Cards**:
```
┌───────────────────────────────┐
│ Top branding/title area       │
└───────────────────────────────┘

┌───────────────────────────────┐
│ Navigation links               │
└───────────────────────────────┘

┌───────────────────────────────┐
│ Primary page content (ONE)     │
└───────────────────────────────┘

┌───────────────────────────────┐
│ Self-contained content         │
└───────────────────────────────┘

┌───────────────────────────────┐
│ Thematic grouping              │
└───────────────────────────────┘

┌───────────────────────────────┐
│ Related sidebar content        │
└───────────────────────────────┘

┌───────────────────────────────┐
│ Bottom meta information        │
└───────────────────────────────┘
```

**Activity**:
1. Spread cards on desk face-up
2. Students match element cards with purpose cards
3. Discuss answers as a group

**Answer Key**: header→top branding, nav→navigation, main→primary content, article→self-contained, section→thematic grouping, aside→sidebar, footer→bottom meta

---

### Exercise 2: Draw the Heading Hierarchy Tree

**Materials**: Blank paper, pencil

**Instructions**:
> "Draw a tree diagram showing proper heading hierarchy for a restaurant's About page. Include:
> - ONE h1 (page title)
> - Two h2 sections: 'Our Story' and 'Our Values'
> - Under 'Our Story': two h3 subsections
> - Under 'Our Values': two h3 subsections"

**Sample Answer** (for instructor):
```
         h1: About Joe's Pizza
                  │
        ┌─────────┴─────────┐
        ↓                   ↓
   h2: Our Story       h2: Our Values
        │                   │
    ┌───┴───┐           ┌───┴───┐
    ↓       ↓           ↓       ↓
h3: Early h3: Growth h3: Quality h3: Community
   Years                Ingredients  First
```

**Discussion**: Why is this hierarchy better than random heading levels?

---

### Exercise 3: Spot the Accessibility Errors (Printed Code)

**Materials**: Printed HTML with intentional errors

**Printed Code**:
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>About Us</title>
</head>
<body>
  <h1>About Joe's Pizza</h1>
  <h1>Our Story</h1>              <!-- ERROR -->

  <img src="chef.jpg">             <!-- ERROR -->

  <h4>The Early Years</h4>         <!-- ERROR -->

  <div class="nav">                <!-- ERROR (not semantic) -->
    <a href="home.html">Home</a>
  </div>

  <h2>Our Values</h2>
</body>
</html>
```

**Instructions**:
> "Circle all the accessibility errors you can find. List what's wrong and how to fix it."

**Answer Key** (for instructor):
1. **Line 8**: Multiple h1 tags → Change second h1 to h2
2. **Line 10**: Missing alt text → Add `alt="Chef flipping pizza dough"`
3. **Line 12**: Skipped heading levels (h1 → h4) → Should be h3 (under h2 "Our Story")
4. **Line 14**: Using div instead of semantic element → Change to `<nav>`

---

### Exercise 4: Write Semantic HTML by Hand

**Materials**: Blank lined paper, pencil

**Instructions**:
> "Write the HTML code for a restaurant's About page by hand. Include:
> - Proper DOCTYPE and html structure
> - Semantic header with h1
> - Semantic nav with 3 links
> - Semantic main with article
> - Semantic footer
> - All tags must be closed properly
> - Add ONE image with alt text"

**Evaluation**:
- Instructor collects papers
- Checks for semantic elements, proper nesting, alt text
- Returns with corrections (students can type it up tomorrow)

**Why This Works**:
- Writing code by hand slows down thinking (catches errors)
- Forces students to remember syntax (no autocomplete)
- Historical: Many developers learned this way

---

## 🛠️ Emergency Equipment Checklist

Keep these physical items accessible:

**In Desk Drawer**:
- [ ] USB drive with all backup materials
- [ ] Printed reference guides (laminated, 5 copies)
- [ ] Whiteboard markers (3 colors: black, blue, red)
- [ ] Blank paper for drawing diagrams (50 sheets)
- [ ] Paper-based exercises (20 copies each)
- [ ] Backup laptop charger
- [ ] Extension cord
- [ ] Student pairing cards (for quick pair assignment)

**On USB Drive**:
- [ ] All code examples (10 HTML files)
- [ ] All reference guides (PDFs)
- [ ] Screen reader demo video (backup)
- [ ] Validation screenshots tutorial
- [ ] Semantic HTML diagram images

**Pre-Printed and Laminated**:
- [ ] Semantic HTML reference poster (hang on wall)
- [ ] Heading hierarchy diagram (hang on wall)
- [ ] Accessibility checklist (5 copies for students)

---

## 💡 Recovery Strategies

### If 10 Minutes Lost to Technical Issues:

**Option 1**: Cut break time by 5 minutes (ask students first)
**Option 2**: Extend day by 10 minutes (if facility allows)
**Option 3**: Move some practice to homework/next day warmup
**Option 4**: Use paper exercises for faster learning (no computer boot time)

**Don't**: Rush through concepts or skip validation entirely

---

### If 30+ Minutes Lost:

**Priority Triage** (teach in this order):
1. **Semantic elements basics** (header, nav, main, article, footer) - 15 min
2. **Alt text fundamentals** - 10 min
3. **One heading hierarchy example** - 5 min
4. **Defer**: Full validation lesson to Day 7
5. **Homework**: Students watch validation video, try at home

**Adjust Day 7**: Start with validation review before moving to forms

---

## 🎯 Key Principles for Emergency Handling

1. **Stay Calm**: Students take emotional cues from instructor
2. **Adapt Quickly**: Switch to backup plan within 60 seconds
3. **Reframe Positively**: "This teaches you real-world problem-solving"
4. **Don't Stop Teaching**: Technology fails, but learning continues
5. **Use Humor**: "Computers: can't live with them, can't live without them"
6. **Acknowledge Reality**: "Yes, this is frustrating, but we'll get through it"

---

## 📝 Post-Failure Documentation

After any major technology failure, document:

**What Happened**:
- Which technology failed?
- What time did it fail?
- How long was it down?

**What You Did**:
- Backup plan used
- How effective was it?
- Student reaction

**What to Improve**:
- Were backup materials sufficient?
- What additional backups needed?
- Can we prevent this failure in future?

**Report to**:
- Facility IT team (for infrastructure issues)
- Curriculum coordinator (for lesson plan adjustments)

---

## ✅ Pre-Class Technology Check (5 Minutes Before)

- [ ] Ollama/chatPCC responding to test query
- [ ] VS Code opens and Live Server works
- [ ] HTMLHint extension showing errors on test file
- [ ] Local W3C validator tool accessible and working
- [ ] Screen reader software starts (NVDA or VoiceOver)
- [ ] Projector displaying correctly
- [ ] All student computers powered on
- [ ] USB backup drive accessible
- [ ] Printed materials ready

**If any item fails, activate appropriate backup plan BEFORE class starts.**

---

**Remember**: Technology will fail. Preparedness = professionalism. Your calm, confident handling of tech failures teaches students resilience, problem-solving, and adaptability—skills as important as coding.

---

**Document Version**: 1.0
**Created**: 2025-11-07
**Day**: 6 - Backup Materials & Emergency Preparedness
