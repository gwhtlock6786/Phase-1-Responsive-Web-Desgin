# Day 11 Backup Materials & Emergency Guide

**Day**: 11 of 120
**Phase**: 1 - Digital Foundations
**Week**: 3
**Topic**: CSS Grid Layouts & Sprint Planning
**Version**: 1.0 | **Tier**: 2 (Offline-Compatible)

---

## 📋 Purpose

This guide prepares you for technology failures, internet outages, and other disruptions on Day 11. As an instructor in a DOC facility with limited/no internet and potentially unreliable technology, you need backup plans for every scenario.

**Golden Rule**: Hope for the best, plan for the worst.

---

## 🎒 Pre-Class USB Backup Checklist

### Files to Prepare on USB Drive (BEFORE Class)

**Essential Files** (copy to USB):
- [ ] **Student Guide**: `Student-Guide-Day-11-CSS-Grid-Layouts.md` (PDF version)
- [ ] **Pacing Guide**: `Pacing-Guide-Phase-1-Week-3-Day-11.md` (PDF version)
- [ ] **Lesson Plan**: `Lesson-Plan-Phase-1-Week-3-Day-11.md` (PDF version)
- [ ] **CSS Grid Reference**: `CSS-Grid-Reference-Day-11.md` (PDF + printed copies)
- [ ] **Grid Visual Guide**: `CSS-Grid-Guide-Day-11.md` (PDF + printed copies)
- [ ] **Grid vs Flexbox Diagram**: `Grid-vs-Flexbox-Diagram-Day-11.md` (PDF + printed copies)
- [ ] **Grid Examples Folder**: Complete working HTML/CSS examples
  - `grid-basic-example.html` (3-column grid)
  - `grid-responsive-example.html` (auto-fit with minmax)
  - `grid-template-areas-example.html` (page layout)
  - `learning-page-solution.html` (full solution code)
  - `learning-page-starter.html` (starter template)

**Sprint Planning Files**:
- [ ] **Sprint Backlog Template**: `sprint-2-backlog-template.md`
- [ ] **Sprint Planning Slides**: `day-11-sprint-planning-sprint-2.pptx` (PDF backup)
- [ ] **User Story Examples**: Document with 10+ example user stories
- [ ] **Sprint 1 Retrospective Action Items**: From Day 10 (printed)

**Supporting Materials**:
- [ ] **Chrome DevTools Grid Tutorial**: Screenshots showing how to use Grid overlay
- [ ] **Troubleshooting Guide**: Common CSS Grid errors and fixes
- [ ] **Placeholder Images**: 20+ placeholder images for student project cards
- [ ] **Color Palette Guide**: Safe color combinations for cards and layouts

### Folder Organization on USB

```
USB-DRIVE-DAY-11/
├── ESSENTIAL/
│   ├── Student-Guide-Day-11.pdf
│   ├── Lesson-Plan-Day-11.pdf
│   └── Pacing-Guide-Day-11.pdf
├── REFERENCES/
│   ├── CSS-Grid-Reference.pdf
│   ├── Grid-Visual-Guide.pdf
│   └── Grid-vs-Flexbox-Diagram.pdf
├── CODE-EXAMPLES/
│   ├── grid-basic-example.html
│   ├── grid-responsive-example.html
│   ├── learning-page-solution.html
│   └── learning-page-starter.html
├── SPRINT-PLANNING/
│   ├── sprint-2-backlog-template.md
│   ├── user-story-examples.md
│   └── sprint-1-action-items.md
├── IMAGES/
│   └── placeholder-images/ (20+ images)
└── EMERGENCY/
    └── paper-based-exercises.pdf
```

### When to Distribute USB Files

**Start of Class**:
- Student Guide (if Moodle down)
- Code starter templates

**During Grid Instruction**:
- Grid reference materials (if chatPCC down)
- Working code examples (for students to study)

**If Technology Fails**:
- All materials immediately

---

## 🚨 Technology Failure Scenarios

### Scenario 1: Ollama/chatPCC Down

**Detection**:
- Students report "chatPCC not responding"
- Browser shows connection error to http://localhost:11434
- AI queries timing out

**Immediate Response** (0-5 minutes):
1. **Announce calmly**: "chatPCC is temporarily down. We'll continue without it."
2. **Don't panic**: Students will take cues from your reaction
3. **Check**: Is it all computers or just one? (One = student network issue, All = server down)

**Lesson Adjustment** (5-15 minutes):

**Replace AI Assistant With**:
- **Instructor as AI**: "Instead of asking chatPCC, raise your hand and I'll help"
- **Peer Support**: "Work with your pair partner to debug together"
- **Printed Reference**: Distribute CSS Grid Reference cheatsheet immediately
- **Examples on USB**: Students can study working code examples

**What to Say**:
> "chatPCC is down today, but we can still learn CSS Grid. I've given you printed reference materials that have all the same information. Instead of asking AI, ask me, your partner, or check the reference guide. This is actually good practice - you won't always have AI available in the real world!"

**Activities to Adjust**:
| Original Activity | Without chatPCC Alternative |
|-------------------|------------------------------|
| "Ask chatPCC to explain Grid" | Instructor explains Grid with more detail |
| "Use AI to debug Grid code" | Instructor walks around helping debug |
| "Ask AI about fr unit" | Students read reference material, discuss in pairs |
| "Get AI example of responsive grid" | Distribute working responsive-grid-example.html |

**What NOT to Do**:
- ❌ Spend 30 minutes trying to fix chatPCC (waste of class time)
- ❌ Tell students "We can't do today's lesson" (yes you can!)
- ❌ Improvise without materials (use your prepared backups!)

---

### Scenario 2: Live Server Extension Not Working

**Detection**:
- Students click "Go Live" and nothing happens
- Browser not auto-refreshing on file save
- Port 5500 errors in VS Code

**Immediate Response**:
1. **Check one student's setup**: Is it everyone or just one person?
2. **Quick fix attempt**: Restart VS Code (Ctrl+Shift+P → "Reload Window")
3. **If still broken**: Switch to alternative method

**Alternative Methods** (in order of preference):

**Method 1: Manual File Open**
```
1. Student saves HTML file
2. Right-click file in VS Code Explorer
3. Select "Reveal in File Explorer"
4. Double-click HTML file to open in browser
5. Refresh browser (F5) each time they make changes
```

**What to Say**:
> "Live Server isn't working, so we'll open files directly. It's more manual - you'll need to refresh your browser after each change - but it works the same way."

**Method 2: Python HTTP Server** (if Python installed):
```bash
cd /path/to/project
python -m http.server 8000
# Open browser to http://localhost:8000
```

**Method 3: File:// Protocol**
- Drag HTML file directly into browser
- Refresh manually after changes
- Limitation: Some features may not work (CORS, etc.)

**Activity Adjustment**:
- Add extra time for manual refreshing
- Remind students to save (Ctrl+S) before refreshing browser
- Make "save and refresh" a mantra

---

### Scenario 3: Internet Down

**Detection**:
- Can't access Moodle
- External resources not loading
- CDN-hosted resources failing (if any used)

**Immediate Response**:
1. **Announce**: "Internet is down, but Day 11 works entirely offline!"
2. **Verify offline capabilities**: CSS Grid requires no internet
3. **Adjust submission method**: Collect via USB instead of Moodle

**What Works Offline** (good news!):
- ✅ CSS Grid (100% offline-compatible)
- ✅ HTML/CSS coding in VS Code
- ✅ Chrome DevTools Grid overlay
- ✅ Git commits (to local repository)
- ✅ All code examples and references
- ✅ Sprint Planning ceremony

**What Doesn't Work**:
- ❌ Moodle submissions (collect via USB instead)
- ❌ Git push to remote (commit locally, push tomorrow)
- ❌ External image URLs (use local images on USB)
- ❌ Online research (use provided offline docs)

**Submission Alternative**:
```
End of Class USB Collection:
1. Students save learning.html + styles.css
2. Students copy files to USB drive you provide
3. You collect USB, review work later
4. Upload to Moodle tomorrow when internet returns
```

**What to Say**:
> "Internet is down, but CSS Grid doesn't need internet! Everything we're learning today works offline. At end of class, save your work to USB instead of Moodle. I'll upload it tomorrow."

---

### Scenario 4: Projector Failure

**Detection**:
- Projector won't turn on
- Screen is black or frozen
- Connection issues with laptop

**Immediate Response**:
1. **Don't waste time troubleshooting**: Move to Plan B immediately
2. **Switch to whiteboard/chalkboard**: All Grid concepts can be drawn
3. **Use printouts**: Distribute printed reference materials early

**Whiteboard Teaching Strategy**:

**Draw Grid Concepts**:
```
WHITEBOARD GRID EXAMPLE:

┌──────────────────────────────────┐
│  Grid Container (display: grid)  │
│                                  │
│  ┌───────┐  ┌───────┐  ┌───────┐│
│  │Item 1 │  │Item 2 │  │Item 3 ││  ← grid-template-columns: 1fr 1fr 1fr
│  └───────┘  └───────┘  └───────┘│
│                                  │
│  ┌───────┐  ┌───────┐  ┌───────┐│
│  │Item 4 │  │Item 5 │  │Item 6 ││
│  └───────┘  └───────┘  └───────┘│
│                                  │
└──────────────────────────────────┘

gap: 1rem = space between items
```

**Write Code on Board**:
```css
.gallery {
  display: grid;  ← Step 1: Activate grid
  grid-template-columns: 1fr 1fr 1fr;  ← Step 2: 3 columns
  gap: 1rem;  ← Step 3: Spacing
}
```

**Students Follow Along**:
- Students type code from whiteboard into VS Code
- You walk around checking screens individually
- More personal interaction (silver lining!)

**What to Say**:
> "Projector isn't working today, so I'll write everything on the whiteboard. This is actually better - you have to type the code yourself instead of copy/paste from slides. More learning!"

---

### Scenario 5: Student Computer Crash

**Detection**:
- Student's computer freezes, blue screen, won't start
- Power loss, hardware failure
- File corruption

**Immediate Response**:
1. **Stay calm**: Don't make student feel bad
2. **Quick restart attempt**: Sometimes simple restart fixes
3. **If restart fails**: Move student to backup computer OR pair with another student

**Recovery Options** (in order):

**Option 1: Backup Computer**
- School should have 1-2 spare laptops
- Student logs into Git, pulls latest code
- Continues on backup machine

**Option 2: Pair with Classmate**
- Student joins another student's pair (temporary trio)
- Shares screen time, continues learning
- Retrieves own work tomorrow when computer fixed

**Option 3: Paper-Based Learning**
- Student completes paper exercises (see below)
- Reviews reference materials
- Observes classmates' screens
- Makes up coding work tomorrow

**What to Say to Student**:
> "Your computer crashed - that happens sometimes. Don't worry, your Git commits are saved in the cloud. Use [backup computer / join [Name's] pair] for today. Technology fails sometimes; that's why we use Git!"

**What to Save**:
- If student has ANY access to files, commit to Git immediately
- Copy files to USB as backup
- Email files to instructor (if internet working)

---

### Scenario 6: VS Code Corrupted/Not Opening

**Detection**:
- VS Code won't launch
- Error messages on startup
- Extensions missing or broken

**Immediate Response**:
1. **Check**: Is it just one student or everyone?
2. **Quick fix**: Reinstall VS Code (if time permits - 5 min max)
3. **If no time**: Use alternative editor

**Alternative Editors** (in order of preference):

**Option 1: Notepad++ (if installed)**
- Simple text editor
- Syntax highlighting for HTML/CSS
- Students save as .html and .css files
- Open in browser manually

**Option 2: Notepad (Windows) or TextEdit (Mac)**
- Basic but functional
- No syntax highlighting (harder to read)
- Works for HTML/CSS
- Save with .html extension

**Option 3: Online Editor (if internet working)**
- CodePen.io
- JSFiddle.net
- Students code online, save locally before end of class

**What to Say**:
> "VS Code isn't working, so we'll use [Notepad++/Notepad]. It's more basic - no pretty colors or autocomplete - but you can still write HTML and CSS. This is good experience using different tools!"

**Activity Adjustment**:
- Provide extra time (no autocomplete = slower typing)
- Emphasize saving with correct file extensions
- Walk around helping more (no error highlighting)

---

## 📄 Paper-Based Backup Exercises

**Use these if computers completely fail** (power outage, network down, etc.)

### Exercise 1: Grid Layout Design on Paper

**Materials Needed**: Blank paper, pencils, rulers

**Instructions**:
```
RESTAURANT MENU GRID DESIGN

1. Draw a rectangle representing a webpage
2. Divide it into a 3-column grid (use ruler for straight lines)
3. Draw 6 "menu item cards" in the grid (2 rows × 3 columns)
4. Label each card with:
   - Menu item name
   - Description
   - Price
5. Add spacing between cards (gap)
6. Draw how this would look on mobile (1 column, 6 rows)
```

**What Students Learn**: Grid structure, responsive thinking, layout planning

**Time**: 20 minutes

**Follow-Up Discussion**: Compare designs, discuss Grid properties that create this layout

---

### Exercise 2: CSS Grid Properties Matching Game

**Materials Needed**: Printed cards with property names and descriptions

**Property Cards** (cut these out):
```
┌────────────────────┐
│  display: grid     │
└────────────────────┘

┌──────────────────────────┐
│  grid-template-columns   │
└──────────────────────────┘

┌────────────────────┐
│      gap           │
└────────────────────┘

┌────────────────────┐
│   auto-fit         │
└────────────────────┘

┌────────────────────┐
│   minmax()         │
└────────────────────┘

┌────────────────────┐
│      1fr           │
└────────────────────┘
```

**Description Cards**:
```
┌──────────────────────────────┐
│ Activates grid layout        │
└──────────────────────────────┘

┌──────────────────────────────┐
│ Defines number of columns    │
└──────────────────────────────┘

┌──────────────────────────────┐
│ Spacing between items         │
└──────────────────────────────┘

┌──────────────────────────────┐
│ Fits as many columns as       │
│ possible                      │
└──────────────────────────────┘

┌──────────────────────────────┐
│ Sets minimum and maximum      │
│ column width                  │
└──────────────────────────────┘

┌──────────────────────────────┐
│ Flexible fraction unit        │
└──────────────────────────────┘
```

**Activity**: Students match property to description

**Time**: 15 minutes

**Answer Key**: (instructor checks matches)

---

### Exercise 3: Spot the Grid Errors Worksheet

**Print this worksheet**:

```
FIND THE ERRORS IN THIS CSS GRID CODE

1. .gallery {
     grid-template-columns: 1fr 1fr 1fr;
     gap: 1rem;
   }

   ERROR: ___________________________
   FIX: _____________________________

2. .container {
     display: grid;
     grid-template-colums: repeat(3, 1fr);
   }

   ERROR: ___________________________
   FIX: _____________________________

3. .grid-item {
     display: grid;
     grid-template-columns: 1fr 1fr;
   }

   ERROR: ___________________________
   FIX: _____________________________

4. .gallery {
     display: grid;
     grid-template-columns: repeat(auto-fit, 250px);
   }

   ERROR: ___________________________
   FIX: _____________________________

5. .container {
     display: grid;
     grid-gap: 1rem;
     grid-template-columns: 1fr 1fr 1fr;
   }

   ERROR (subtle): ___________________________
   FIX: _____________________________
```

**Answer Key**:
1. ERROR: Missing `display: grid` | FIX: Add `display: grid;`
2. ERROR: Typo in "columns" (colums) | FIX: `grid-template-columns`
3. ERROR: Grid properties on item, not container | FIX: Move to container
4. ERROR: Missing minmax() with auto-fit | FIX: `repeat(auto-fit, minmax(250px, 1fr))`
5. ERROR: Using old `grid-gap` syntax | FIX: Use `gap` instead

**Time**: 20 minutes

---

### Exercise 4: Grid vs Flexbox Decision Tree

**Print this worksheet**:

```
FOR EACH LAYOUT, DECIDE: GRID OR FLEXBOX?

1. Navigation bar with 5 links in a row
   ☐ Grid  ☐ Flexbox
   Reason: _______________________________

2. Instagram photo grid (3 columns, multiple rows)
   ☐ Grid  ☐ Flexbox
   Reason: _______________________________

3. Button group: [Cancel] [Save] [Delete]
   ☐ Grid  ☐ Flexbox
   Reason: _______________________________

4. Product catalog with 12 items in rows/columns
   ☐ Grid  ☐ Flexbox
   Reason: _______________________________

5. Sidebar menu items stacked vertically
   ☐ Grid  ☐ Flexbox
   Reason: _______________________________

6. Page layout: header, sidebar, main, footer
   ☐ Grid  ☐ Flexbox
   Reason: _______________________________

7. Card content: image, title, text, button (stacked)
   ☐ Grid  ☐ Flexbox
   Reason: _______________________________

8. Calendar week view (7 columns for days)
   ☐ Grid  ☐ Flexbox
   Reason: _______________________________
```

**Answer Key**:
1. Flexbox (1D row)
2. Grid (2D rows + columns)
3. Flexbox (1D row)
4. Grid (2D rows + columns)
5. Flexbox (1D column)
6. Grid (2D complex layout)
7. Flexbox (1D column)
8. Grid (2D rows + columns)

**Time**: 15 minutes

---

## 🧰 Essential Supplies Checklist

**Keep These On Hand ALWAYS**:

### Technology
- [ ] **Backup Laptop**: 1-2 spare computers with all software installed
- [ ] **USB Drives**: 5-10 USB drives (8GB minimum) for file transfer
- [ ] **Power Strips**: Extra power in case outlets fail
- [ ] **Extension Cords**: Reach all student stations
- [ ] **Backup Mouse/Keyboard**: In case student peripherals fail

### Printed Materials
- [ ] **Student Guides**: 15 copies (1 per student + extras)
- [ ] **CSS Grid Reference**: 15 copies (laminated if possible)
- [ ] **Grid vs Flexbox Diagram**: 15 copies (poster-size for walls)
- [ ] **Code Examples**: 15 copies of solution code
- [ ] **Paper Exercises**: 15 copies of each worksheet above

### Writing Supplies
- [ ] **Whiteboard Markers**: 5+ dry-erase markers (different colors)
- [ ] **Eraser**: For whiteboard
- [ ] **Paper**: Blank paper for student exercises
- [ ] **Pencils/Pens**: Extras for students who forget

### Emergency Kit
- [ ] **Backup Battery**: For router/modem (if power flickers)
- [ ] **Flashlights**: In case of power outage
- [ ] **Timer**: For pair programming rotations (phone timer works)
- [ ] **First Aid Kit**: General safety

---

## 📞 Emergency Contact List

**Before Class Starts, Have These Numbers Ready**:

| Contact | Phone Number | When to Call |
|---------|--------------|--------------|
| **IT Support** | _______________ | Internet down, network issues, server problems |
| **Facilities** | _______________ | Power outage, HVAC failure, room issues |
| **DOC Supervisor** | _______________ | Student behavioral issues, security concerns |
| **Program Director** | _______________ | Major disruptions, need to cancel/reschedule |
| **Backup Instructor** | _______________ | Personal emergency, need substitute |

---

## 🎯 Recovery Timeline

**If Technology Fails, Here's How to Recover**:

### Same Day (During Class)
- Switch to paper exercises immediately (don't waste time troubleshooting)
- Use whiteboard for instruction
- Collect work via USB instead of Moodle
- Continue teaching - students still learn!

### Next Day (Day 12)
- Upload collected USB work to Moodle
- Students push Git commits if local-only yesterday
- 15-minute "catch-up" session for students who missed coding time
- Move forward with Day 12 content (don't fall behind)

### If Major Disruption
- **1-2 hours lost**: Shorten activities on Day 12, prioritize hands-on coding
- **Half day lost**: Combine Day 11 + Day 12 grid work, skip some advanced features
- **Full day lost**: Day 11 becomes homework assignment with extra support Day 12

---

## ✅ Pre-Class Readiness Checklist

**The Night Before Day 11**:
- [ ] USB drive prepared with all files (see checklist at top)
- [ ] 15 copies of all reference materials printed
- [ ] Spare laptop charged and software installed
- [ ] chatPCC server tested (http://localhost:11434)
- [ ] All code examples tested and working
- [ ] Emergency contact numbers in phone
- [ ] Whiteboard markers tested (not dried out)
- [ ] Backup paper exercises copied
- [ ] Mental preparation: "I'm ready for anything!"

**Morning of Day 11** (30 min before students arrive):
- [ ] Test chatPCC (open browser, test query)
- [ ] Test projector (connect laptop, display slides)
- [ ] Test student workstations (1-2 random computers)
- [ ] Place printed materials on desk (easy to grab)
- [ ] Write daily schedule on whiteboard
- [ ] USB drive in pocket (ready to distribute)
- [ ] Timer ready for pair programming rotations
- [ ] Smile - you've got this! 😊

---

## 💡 Pro Tips from Experienced Instructors

**"I've taught in DOC facilities for 5 years. Here's what I've learned:"**

1. **Always Have Plan B AND Plan C**: Technology fails. A lot. More than you think.

2. **Paper Exercises Are Your Friend**: Students sometimes learn BETTER without computers - they can't copy/paste, they have to think.

3. **Don't Apologize for Tech Failures**: Say "This is real-world - tech fails in professional settings too. Let's adapt!"

4. **Students Remember Disasters**: The day the power went out and you taught CSS Grid on the whiteboard? They'll remember that lesson better than any "perfect" day.

5. **USB Drives Save Lives**: Keep 5 USB drives in your bag at all times. You'll use them.

6. **Printed Reference Materials >> Digital**: Students can't lose a laminated reference card. They can lose access to Moodle.

7. **Backup Computer Setup**: Spend 1 hour setting up spare laptop EXACTLY like student computers. Worth it.

8. **Practice Paper Teaching**: Run through lesson on whiteboard before class. You'll be ready when projector fails.

9. **Students Are Resilient**: They've survived worse than a computer crash. Keep calm, they'll follow your lead.

10. **Celebrate Adaptability**: "We learned Grid without chatPCC today - you're now more self-sufficient than students who always have AI!"

---

## 🚀 Worst-Case Scenario: No Computers At All

**Total Power Outage, All Computers Down**

### Immediate Response
1. **Don't Cancel Class**: Learning can happen without computers
2. **Move to paper-based learning**: Use all exercises above
3. **Teach concepts deeply**: More time for Grid theory and understanding
4. **Socratic method**: Discussion, Q&A, whiteboard examples

### Alternative Schedule (6 hours, no computers)

**9:00-9:15**: Daily Standup (verbal only, no computers needed)

**9:15-9:45**: Sprint Planning (paper-based, write user stories on whiteboard)

**9:45-11:00**: Grid Concepts on Whiteboard
- Draw all Grid examples
- Students copy code examples on paper
- Q&A, discussion

**11:00-11:15**: Break

**11:15-12:30**: Paper Exercises (all 4 exercises above)

**12:30-1:00**: Lunch

**1:00-2:30**: Grid Layout Design Activity
- Students design restaurant menu layout on paper
- Present designs to class
- Discuss Grid properties that would create design

**2:30-2:45**: Break

**2:45-3:30**: Grid vs Flexbox Deep Discussion
- Whiteboard examples
- Students debate which to use for various scenarios
- Build decision-making skills

**3:30-4:00**: Review & Preview Tomorrow
- Summarize key concepts
- Preview Day 12 (CSS Variables & Transitions)
- Assign "code this up" homework (when computers working again)

### What to Say to Students
> "No computers today, but we're still learning Grid! In fact, you might understand it BETTER by drawing it on paper first. When computers are back, you'll code this up and it'll make perfect sense. Professional developers often sketch designs on paper before coding - we're doing real-world workflow today!"

---

## Version Info

**Version**: 1.0
**Created**: 2025-11-09
**Day**: 11 (Phase 1 Week 3)
**Format**: Emergency preparedness guide

---

**REMEMBER**: You are a professional educator. Technology fails. You don't. Students will remember HOW you handled the crisis more than the crisis itself. Stay calm, use your backups, keep teaching.

**YOU'VE GOT THIS!** 💪

---

**END OF DAY 11 BACKUP MATERIALS README**
