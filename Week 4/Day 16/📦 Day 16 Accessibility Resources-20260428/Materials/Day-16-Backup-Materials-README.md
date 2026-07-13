# Day 16 Backup Materials - Emergency Preparedness Guide

**Purpose**: Emergency preparedness guide for technology failures during Day 16 accessibility lesson
**Target**: Instructors teaching Phase 1 Week 4 Day 16
**Context**: Tier 2 environment (limited internet, potential tool failures)

---

## 🚨 Emergency Scenarios & Response Plans

This guide provides paper-based backup exercises and alternative teaching strategies for 5 common technology failure scenarios on Day 16.

---

## Scenario 1: Chrome Lighthouse Tool Fails

### Problem
- Chrome DevTools won't open (F12 broken)
- Lighthouse tab missing or crashes
- Lighthouse audit fails to run (spinning forever)
- Results show all 0s or error messages

### Root Causes (Tier 2 Specific)
- Chrome version too old (Lighthouse not available)
- Browser extension conflicts
- Computer memory too low (audit crashes)
- Corrupt Chrome profile

### Immediate Response (5 minutes)

**Quick Fixes to Try**:
1. Close ALL other browser tabs and windows
2. Restart Chrome completely
3. Try Incognito mode: Ctrl+Shift+N (extensions disabled)
4. Check for updates: Menu → Help → About Chrome

**If Quick Fixes Fail** → Switch to backup plan below

---

### Backup Plan A: Manual Accessibility Checklist (45-60 minutes)

**What You Need**:
- Printed "Manual Accessibility Audit Checklist" (below)
- Clipboard for each student
- Pen/pencil
- Student's portfolio HTML file (printed or on screen)

**Instructions**:

1. **Distribute Printed Checklist** (5 minutes)
   - Give each student a copy
   - Explain: "Lighthouse is down, so we're doing manual accessibility audit - just like professional auditors do for WCAG compliance certification"

2. **Group Walk-Through** (15 minutes)
   - Project checklist on screen (or write on board)
   - Go through each item together
   - Demo: Open a sample portfolio, check first 3 items as class
   - Example: "Item 1: Do all images have alt text? Let's look at our HTML. Search for `<img`. Do you see `alt=` on every one?"

3. **Individual Audit** (30 minutes)
   - Students work through checklist on their own portfolio
   - Circle ✅ for pass, ❌ for fail on each item
   - For each ❌, student writes what needs to be fixed
   - Instructor circulates to help interpret checklist

4. **Calculate Manual Score** (5 minutes)
   - Each ✅ = 5 points (20 items × 5 = 100 total)
   - 18-20 items passing = 90-100 (Excellent)
   - 16-17 items passing = 80-89 (Good)
   - 14-15 items passing = 70-79 (Needs Work)
   - "If you got 18+ checks, that's equivalent to 90+ Lighthouse score!"

5. **Fix Issues** (remaining time)
   - Students fix all items marked ❌
   - Re-audit manually to verify fixes
   - Aim for 18-20 items passing by end of class

---

#### Manual Accessibility Audit Checklist (Print This!)

```
MANUAL ACCESSIBILITY AUDIT CHECKLIST
Student Name: ___________________  Date: ___________

Audit Your Portfolio - Check ✅ or ✗ for each item:

IMAGES & ALT TEXT (5 items):
[ ] 1. All <img> tags have alt attribute (none missing)
[ ] 2. Alt text is descriptive (not "image" or "picture")
[ ] 3. Decorative images use alt="" (empty, not missing)
[ ] 4. Alt text for functional images describes action
[ ] 5. Images with text include that text in alt

ARIA ATTRIBUTES (5 items):
[ ] 6. Icon-only buttons have aria-label
[ ] 7. ARIA labels are descriptive (not generic)
[ ] 8. Current page marked with aria-current="page"
[ ] 9. No ARIA on elements with clear visible text
[ ] 10. Main sections have aria-label or aria-labelledby

KEYBOARD NAVIGATION (5 items):
[ ] 11. Can Tab to ALL interactive elements (test it!)
[ ] 12. Tab order is logical (top to bottom, left to right)
[ ] 13. Enter key activates focused links and buttons
[ ] 14. Shift+Tab moves focus backward correctly
[ ] 15. All interactive elements are <button> or <a> (not <div>)

FOCUS INDICATORS (3 items):
[ ] 16. Every interactive element shows visible focus
[ ] 17. Focus indicators are easy to see (not faint)
[ ] 18. No focus:outline-none without replacement

FORMS (2 items):
[ ] 19. All form inputs have associated <label>
[ ] 20. Labels connect to inputs via "for" and "id"

SCORE: _____/20 (multiply by 5 for percentage)

90+ = 18-20 items ✅  (Excellent - WCAG Level AA)
80-89 = 16-17 items ✅  (Good)
70-79 = 14-15 items ✅  (Needs Work)
<70 = <14 items ✅  (Must Fix Issues)

ITEMS TO FIX:
1. ________________________________________
2. ________________________________________
3. ________________________________________
4. ________________________________________

RE-AUDIT AFTER FIXES: _____/20
```

---

### Backup Plan B: Peer Review Accessibility Audit (30-45 minutes)

**What You Need**:
- Paired students (A and B)
- Printed "Peer Review Guide" (below)
- Access to portfolios (computers working, just no Lighthouse)

**Instructions**:

1. **Pair Students** (3 minutes)
   - Partner students (mixed skill levels)
   - Explain: "You'll audit your partner's portfolio like you're a WCAG compliance auditor hired by a company"

2. **Review Process** (40 minutes total, 20 min per portfolio)
   - Partner A opens their portfolio
   - Partner B follows "Peer Review Guide" and tests:
     - Visual check (alt text, focus indicators)
     - Keyboard navigation (Tab through site)
     - Code inspection (ARIA, semantic HTML)
   - Partner B documents findings on paper
   - Switch roles, repeat for Partner B's portfolio

3. **Fix Issues Together** (remaining time)
   - Pairs work together to fix all identified issues
   - Re-test after each fix
   - Goal: 100% pass on peer review

---

#### Peer Review Guide (Print This!)

```
PEER ACCESSIBILITY REVIEW GUIDE

Reviewer: ___________  Portfolio Owner: ___________

PART 1: VISUAL INSPECTION (5 minutes)
Open the portfolio. Look at the page visually.

[ ] All images visible on page (none broken)
[ ] Text is readable (good contrast, not too light)
[ ] Layout looks organized (clear structure)
[ ] Navigation menu visible and understandable

PART 2: KEYBOARD TESTING (10 minutes)
Ask portfolio owner: "Don't touch your mouse!"

[ ] Press Tab - does first element get focus?
[ ] Can you SEE where focus is? (outline/ring visible)
[ ] Press Tab through entire page - reaches all links/buttons?
[ ] Tab order makes sense (top to bottom, left to right)?
[ ] Press Enter on focused link - does it navigate?
[ ] Press Shift+Tab - moves focus backward?

Issues Found:
_____________________________________________
_____________________________________________

PART 3: CODE INSPECTION (5 minutes)
Open portfolio HTML in VS Code or text editor.

IMAGES:
[ ] Search for "<img" - do ALL have alt= ?
[ ] Read alt text - is it descriptive or generic?

BUTTONS:
[ ] Search for "<button" - count: _____
[ ] Search for "<div" onclick - count: _____ (should be 0!)
[ ] Any buttons with ONLY icons? Do they have aria-label?

FORMS (if present):
[ ] Search for "<input" - do they have associated <label>?

ARIA:
[ ] Search for "aria-label" - used only on icon elements?
[ ] Search for "aria-current" - on current nav page?

Issues Found:
_____________________________________________
_____________________________________________

SUMMARY:
Pass: [ ]  Needs Minor Fixes: [ ]  Needs Major Fixes: [ ]

Top 3 Improvements Needed:
1. _________________________________________
2. _________________________________________
3. _________________________________________

Reviewer Signature: ____________  Date: _______
```

---

## Scenario 2: chatPCC / Ollama AI Server Down

### Problem
- Local AI server (Ollama) not responding
- Students can't access chatPCC for accessibility questions
- API errors when trying to ask AI for help

### Root Causes (Tier 2 Specific)
- Server crashed overnight
- Network connectivity to server lost
- Ollama process hung (needs restart)
- Server overloaded with requests

### Immediate Response (5 minutes)

**Quick Fixes to Try**:
1. Check server status: Open terminal, run `ollama list` (instructor machine)
2. Restart Ollama: `ollama serve` (on server machine)
3. Test with simple query: `curl http://localhost:11434` (should respond)
4. Verify network: Students can ping server IP

**If Quick Fixes Fail** → Switch to backup plan below

---

### Backup Plan: Instructor-Led Q&A + Printed Reference Materials

**What You Need**:
- Printed "Accessibility Fundamentals Reference" (already created)
- Printed "ARIA Attributes Guide" (already created)
- Whiteboard/projector for live examples
- "Common Accessibility Questions & Answers" handout (below)

**Instructions**:

1. **Distribute Printed References** (5 minutes)
   - Give each student:
     - Accessibility Fundamentals Reference
     - ARIA Attributes Guide
     - Common Questions & Answers sheet
   - "These replace the AI today. All answers are in these guides."

2. **Establish Help Protocol** (2 minutes)
   - "If you have a question, first check the printed guides (3 minutes)"
   - "If still stuck, raise your hand - I'll come to you"
   - "Or ask your pair programming partner"
   - "Write questions on board - I'll answer for whole class every 30 minutes"

3. **Question Board** (ongoing)
   - Dedicate section of whiteboard: "Questions?"
   - Students write questions when stuck
   - Every 30 minutes, pause class and answer top 3-5 questions
   - Answers benefit everyone

4. **Live Examples** (as needed)
   - When common question comes up, do live coding demo
   - Project on screen, fix issue together as class
   - Students follow along on their own portfolio

---

#### Common Accessibility Questions & Answers (Print This!)

```
COMMON ACCESSIBILITY QUESTIONS & ANSWERS

Q1: "What alt text should I write for my project screenshot?"
A: Describe what the image SHOWS: "Screenshot of restaurant website
   with navigation menu, hero image of pizza, and contact form below."
   NOT: "image" or "screenshot" (too generic)

Q2: "Do I need aria-label if my button already has text?"
A: NO! If button says "Submit" visually, that's enough. ARIA is ONLY
   for elements with no visible text (icon buttons, icon links).

Q3: "My Tab key isn't working. What's wrong?"
A: Check if you're using <button> or <div>. Divs aren't keyboard
   accessible. Change <div onclick=""> to <button>.

Q4: "How do I make focus indicators visible?"
A: Add these Tailwind classes to ALL links and buttons:
   focus:ring-2 focus:ring-blue-500 focus:ring-offset-2

Q5: "What's the difference between aria-label and aria-labelledby?"
A: aria-label="text" - you write the label directly
   aria-labelledby="id" - you reference existing text by ID

Q6: "Is alt='' the same as no alt attribute?"
A: NO! alt='' (empty) is for decorative images - screen readers skip.
   Missing alt (no attribute) is an ERROR - screen readers announce
   filename which is confusing.

Q7: "My Lighthouse score is 88. How do I get to 90?"
A: Look at WARNINGS (not just errors). Often last few points are:
   - One remaining contrast issue (change text color)
   - One decorative image needs alt=""
   - One heading hierarchy fix (h1 → h2 → h3, no skipping)

Q8: "Can I use ARIA on every element to be extra accessible?"
A: NO! Too much ARIA creates noise for screen readers. Only use
   ARIA when semantic HTML isn't enough. Remember: "First Rule
   of ARIA: Don't use ARIA."

Q9: "What if I have a logo that's also a link?"
A: <a href="/"><img src="logo.png" alt="Company Name homepage"></a>
   The alt text should describe what clicking does: go to homepage.

Q10: "Do I need aria-hidden on Font Awesome icons?"
A: YES if icon is decorative: <i class="fa fa-heart" aria-hidden="true">
   and add aria-label to parent button/link with meaningful text.

Q11: "My tab order is backwards. How do I fix it?"
A: Remove any tabindex="1", tabindex="2", etc. Only use tabindex="0"
   (makes non-interactive focusable) or tabindex="-1" (removes from
   tab order). Tab order follows HTML source order.

Q12: "Can I just copy ARIA code from AI without understanding it?"
A: NO! AI makes mistakes with ARIA. Always check what it does:
   - Does this element already have visible text? (no ARIA needed)
   - Is this the right ARIA attribute for this element?
   - Did AI add ARIA to everything? (overuse - remove most)

Q13: "What if my website has no images?"
A: That's fine! You'll pass the alt text checks automatically.
   Focus on ARIA labels, keyboard navigation, and focus indicators.

Q14: "Is 85 Lighthouse score good enough?"
A: Professional standard is 90+. You're close! Check remaining
   warnings and fix 1-2 small issues to hit 90.

Q15: "Do I need to test with a real screen reader?"
A: Lighthouse tests most screen reader issues automatically.
   Keyboard navigation testing catches 80% of screen reader
   problems. Real screen reader testing is optional but valuable.
```

---

## Scenario 3: Student Computers Crash / Mass Computer Failure

### Problem
- Multiple student computers freeze, crash, or won't boot
- Power outage affecting lab computers
- Network down, can't access files or Git
- 30%+ of class can't work on computers

### Immediate Response (10 minutes)

**Quick Assessment**:
1. How many computers affected? (count hands)
2. Can students share computers? (2 students per working machine)
3. Are files accessible? (local files still there, or cloud/Git?)
4. Estimated fix time? (quick reboot vs call IT)

**If >30% Computers Down** → Switch to backup plan

---

### Backup Plan: Paper-Based Accessibility Workshop

**What You Need**:
- Printed portfolio HTML (prepare beforehand as precaution)
- Red, blue, and green pens/highlighters
- Paper worksheets (below)
- Whiteboard for group demos

**Instructions** (90 minutes):

1. **Distribute Printed Portfolios** (5 minutes)
   - Give each student printed copy of their portfolio HTML
   - If unavailable, use sample portfolio (prepare beforehand)
   - "We're doing code review on paper today - like senior developers reviewing junior code"

2. **Alt Text Exercise** (20 minutes)
   - Find all `<img>` tags (highlight in yellow)
   - For each image:
     - Does it have alt attribute? (check YES/NO)
     - Is alt text descriptive? (check GOOD/GENERIC/MISSING)
   - Write improved alt text next to each image in blue pen
   - Group share: 3 students read their best alt text examples

3. **ARIA Attributes Exercise** (20 minutes)
   - Find all buttons (highlight in green)
   - For each button:
     - Is it a real `<button>` or a `<div>`? (circle!)
     - Does it have visible text or just icon?
     - If icon only, write `aria-label="description"` above it in blue
   - Find navigation (highlight in pink)
   - Add `aria-current="page"` to home link in blue pen
   - Pair share: Compare with partner, check each other's ARIA

4. **Keyboard Navigation Exercise** (20 minutes)
   - Number all interactive elements in source order (1, 2, 3...)
   - Draw arrows showing Tab flow: element 1 → element 2 → element 3
   - Check: Does order match visual layout? (top to bottom)
   - Find all `<div onclick>` - cross out in RED, write `<button>` above
   - For each interactive element, add annotation:
     `focus:ring-2 focus:ring-blue-500` in blue pen

5. **Peer Review** (15 minutes)
   - Exchange papers with partner
   - Partner checks all blue pen additions:
     - Alt text descriptive? ✓ or ✗
     - ARIA used correctly? ✓ or ✗
     - Focus indicators added? ✓ or ✗
   - Return papers, discuss findings

6. **Score Estimation** (10 minutes)
   - Count improvements made:
     - 1 point per alt text added/fixed
     - 1 point per ARIA label added correctly
     - 1 point per `<div>` changed to `<button>`
     - 1 point per focus indicator added
   - Estimate final score:
     - 18+ improvements = 90+ Lighthouse equivalent
     - 15-17 improvements = 85-89 equivalent
     - 12-14 improvements = 80-84 equivalent

7. **When Computers Back** (remaining time)
   - Type all blue pen additions into actual HTML
   - Run Lighthouse to verify paper predictions
   - Compare paper score estimate to real Lighthouse score

---

#### Paper Accessibility Audit Worksheet (Print This!)

```
PAPER ACCESSIBILITY AUDIT WORKSHEET
Student Name: _______________  Partner: _______________

PART 1: ALT TEXT AUDIT (highlight all <img> in yellow)

Image 1 Location: Line _____ or Section _________
Current alt text: ____________________________
☐ Missing  ☐ Generic  ☐ Descriptive
Improved alt text: ___________________________

Image 2 Location: Line _____ or Section _________
Current alt text: ____________________________
☐ Missing  ☐ Generic  ☐ Descriptive
Improved alt text: ___________________________

[Repeat for all images - add pages as needed]

PART 2: BUTTON AUDIT (highlight all buttons in green)

Button 1 Location: Line _____ or Section _________
Element type: ☐ <button>  ☐ <div> or <span>
Has visible text: ☐ YES  ☐ NO (icon only)
If icon only, add: aria-label="_________________"
If <div>, change to: <button>

Button 2 Location: Line _____ or Section _________
[Same format...]

PART 3: KEYBOARD NAVIGATION

Number all interactive elements in source order:
Navigation links: 1, 2, 3, 4...
Buttons: 5, 6, 7...
Form inputs: 8, 9, 10...
Content links: 11, 12, 13...

Tab order logical? ☐ YES  ☐ NO (explain: ________)

PART 4: FOCUS INDICATORS

List elements needing focus indicators:
1. ___________ (add: focus:ring-2 focus:ring-blue-500)
2. ___________ (add: focus:ring-2 focus:ring-blue-500)
3. ___________ (add: focus:ring-2 focus:ring-blue-500)

ESTIMATED SCORE: _____/100
(Count all improvements × 5 points each)

PARTNER VERIFICATION:
Alt text checked: ☐  ARIA checked: ☐  Keyboard checked: ☐
Partner signature: ______________
```

---

## Scenario 4: Git Server / GitLab Down

### Problem
- Can't push commits to Git
- Can't clone repositories
- GitLab CE server unreachable
- Students need to submit but Git is broken

### Immediate Response (5 minutes)

**Quick Fixes to Try**:
1. Check server status (ping GitLab server IP)
2. Try local Git operations (still works without server):
   - `git add .`
   - `git commit -m "message"`
3. Verify commits saved locally: `git log`

**If Server Can't Be Fixed Today** → Switch to backup plan

---

### Backup Plan A: Local Git + USB Collection

**What You Need**:
- USB drive (instructor)
- Folder structure: `Day16_Submissions/StudentName/`

**Instructions**:

1. **Local Git Commits** (15 minutes)
   - Students still do Git workflow locally:
     ```bash
     git add .
     git commit -m "Improve accessibility to 90+ Lighthouse score

     - Added descriptive alt text to all images
     - Implemented ARIA labels for icon buttons
     - Added focus indicators with Tailwind classes
     - Tested keyboard navigation (Tab, Enter, Shift+Tab)
     - Achieved Lighthouse accessibility score: 93/100

     Meets WCAG 2.1 Level AA compliance standards."
     ```
   - Local commits saved (can push when server back)

2. **USB File Collection** (20 minutes)
   - Instructor goes desk-to-desk with USB drive
   - Each student copies their entire portfolio folder to USB:
     - Portfolio HTML/CSS files
     - Before Lighthouse screenshot
     - After Lighthouse screenshot
     - Git log output (showing commits): `git log > git-log.txt`
   - Instructor labels folders: `StudentName_Portfolio_Day16/`

3. **Future Push** (next day)
   - When Git server back up:
     - Students push local commits: `git push`
     - Instructor verifies all commits appear in GitLab
     - Commits retroactively synced with proper timestamps

---

### Backup Plan B: Moodle-Only Submission

**Instructions**:

1. **Skip Git Entirely for Today** (acknowledge to students)
   - "Git server is down. For today only, submit directly to Moodle"
   - "Tomorrow when Git is back, we'll commit and push retroactively"

2. **Moodle Submission** (15 minutes)
   - Students upload to Moodle:
     - Portfolio .zip file (all HTML/CSS)
     - Before Lighthouse screenshot (.png)
     - After Lighthouse screenshot (.png)
     - Text document listing changes made:
       ```
       Accessibility Improvements Made:
       1. Added alt text to 6 images
       2. Added aria-label to 3 icon buttons
       3. Added focus indicators to all 12 interactive elements
       4. Fixed 1 color contrast issue (text-gray-700 vs text-gray-400)
       5. Tested keyboard navigation - all elements reachable

       Lighthouse Score: 68 → 93 (improved by 25 points)
       ```

3. **Git Catch-Up** (next day when server back)
   - Morning of Day 17:
     - 15-minute "Git Catch-Up Session"
     - All students commit yesterday's work
     - Push to server
     - Instructor verifies in GitLab

---

## Scenario 5: Projector / Screen Sharing Failure

### Problem
- Projector won't turn on
- Can't display instructor's screen
- HDMI cable broken
- Student can't see demonstrations

### Immediate Response (5 minutes)

**Quick Fixes to Try**:
1. Check cable connections (HDMI, power)
2. Try different input source (VGA, wireless)
3. Restart projector and computer
4. Use backup laptop if primary won't connect

**If Projector Can't Be Fixed** → Switch to backup plan

---

### Backup Plan A: Whiteboard Teaching + Printed Examples

**What You Need**:
- Whiteboard and markers (4 colors)
- Printed code examples (prepare beforehand)
- Printed Lighthouse screenshots (before/after examples)

**Instructions**:

1. **Whiteboard Code Examples** (write code on board)
   ```html
   [Draw on board with clear handwriting]

   ALT TEXT EXAMPLE:

   ❌ BAD:
   <img src="menu.jpg">

   ✅ GOOD:
   <img src="menu.jpg" alt="Joe's Pizza menu showing appetizers, pizzas, and desserts">

   [Students copy into notebooks]
   ```

2. **Circulate with Laptop** (go desk-to-desk)
   - Open laptop with example portfolio
   - Show 3-5 students at a time
   - Demo Lighthouse, keyboard navigation, code examples
   - Rotate through class (15-20 minute rotation)

3. **Printed Examples** (distribute copies)
   - Print sample accessible portfolio code
   - Print Lighthouse before/after screenshots
   - Print ARIA attribute examples
   - Students reference printed materials instead of screen

4. **Peer Demonstrations** (students teach students)
   - Find 2-3 advanced students who "get it"
   - They demo on their own screens to small groups
   - Rotate groups every 15 minutes
   - Instructor supervises and clarifies

---

### Backup Plan B: Self-Guided Learning

**What You Need**:
- Complete printed Student Guide (Day 16)
- Printed ARIA Guide
- Printed Lighthouse Workflow
- Printed checklist for self-assessment

**Instructions**:

1. **Distribute All Printed Materials** (5 minutes)
   - Student Guide (comprehensive instructions)
   - ARIA Attributes Guide (visual examples)
   - Lighthouse Workflow (step-by-step)
   - Keyboard Navigation Checklist
   - "Everything you need is in these guides - read carefully!"

2. **Self-Paced Work** (90 minutes)
   - Students work through Student Guide independently
   - Activities 1-3 completed at own pace
   - Reference printed guides when stuck
   - Instructor circulates for 1-on-1 help

3. **Pair Check-Ins** (every 30 minutes)
   - Stop class briefly
   - "Turn to your partner"
   - "Show them where you are in the guide"
   - "Help each other with any confusion"
   - "Then continue independently"

4. **Small Group Help Sessions** (as needed)
   - If 3+ students stuck on same thing:
     - Gather them around instructor laptop
     - Demo just for that group
     - Others continue independently

---

## 🎒 Pre-Class Preparation Checklist

**To prepare for potential failures, have ready**:

- [ ] **Printed Materials** (30 copies each):
  - [ ] Manual Accessibility Audit Checklist
  - [ ] Peer Review Guide
  - [ ] Common Questions & Answers
  - [ ] Paper Accessibility Audit Worksheet
  - [ ] Student portfolios HTML (if possible)
  - [ ] Sample accessible portfolio code
  - [ ] Before/after Lighthouse screenshots

- [ ] **Physical Tools**:
  - [ ] USB drive (for file collection if Git down)
  - [ ] Whiteboard markers (4 colors)
  - [ ] Clipboard (1 per student)
  - [ ] Printed Accessibility References (already in materials folder)

- [ ] **Emergency Contacts**:
  - [ ] IT support phone number (for computer issues)
  - [ ] Network admin contact (for server issues)
  - [ ] Backup instructor (if need to split class)

- [ ] **Tested Backup Examples**:
  - [ ] Sample portfolio with accessibility issues (for demos)
  - [ ] Sample portfolio with 90+ score (for reference)
  - [ ] Lighthouse screenshots showing common errors

---

## 📝 Post-Incident Documentation

**After using any backup plan, document**:

1. **What Failed**:
   - Specific tool/technology that broke
   - Time of failure
   - Duration of outage
   - Number of students affected

2. **Backup Plan Used**:
   - Which scenario backup plan
   - How long backup activities took
   - Student feedback on backup effectiveness

3. **Lessons Learned**:
   - What worked well about backup plan
   - What could be improved
   - Additional materials needed for future

4. **Preventive Measures**:
   - What can be done to prevent future failures
   - Additional redundancy needed
   - Pre-class tests to run

**Report to**: Curriculum coordinator and IT department

---

## 🎯 Success Criteria for Backup Plans

**A backup plan is successful if**:

- [ ] ✅ >80% of students still achieve learning objectives
- [ ] ✅ Students complete hands-on accessibility improvements
- [ ] ✅ Students can demonstrate keyboard navigation understanding
- [ ] ✅ Students submit portfolio with accessibility improvements
- [ ] ✅ Class stays on schedule (no full-day lost)
- [ ] ✅ Student morale remains positive (not frustrated by tech issues)

**If backup plan fails these criteria** → Consider postponing lesson and rescheduling when technology working.

---

## 💡 Pro Tips for Emergency Teaching

1. **Stay Calm**: Students take emotional cues from instructor
2. **Be Positive**: "Great opportunity to learn manual auditing like professionals do!"
3. **Adjust Expectations**: 85+ score may be acceptable if major tech issues
4. **Document Everything**: Paper submissions can be graded later
5. **Communicate Clearly**: Explain what's happening and why backup plan needed
6. **Praise Flexibility**: "You're handling this technology challenge like pros!"

---

**Document Version**: 1.0
**Created**: 2025-11-10
**Phase**: 1 - Digital Foundations
**Week**: 4 - Day 16
**Tier**: 2 (Limited Internet, Local Infrastructure)
