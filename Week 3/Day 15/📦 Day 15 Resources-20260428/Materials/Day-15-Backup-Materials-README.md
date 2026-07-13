# Day 15 Backup Materials - Emergency Guide

**Purpose**: When technology fails, this guide keeps class running smoothly

**Critical Principle**: Portfolio development can continue even if internet, AI, or other systems fail. Students can build portfolios offline with these backup strategies.

---

## 🎒 USB Backup Checklist (Prepare Before Class)

### Essential Files to Have on USB Drive

**Portfolio Templates** (Tier 2 compatible):
- [ ] `portfolio-starter-template.html` - Basic HTML5 structure with Tailwind CDN
- [ ] `portfolio-hero-example.html` - Complete hero section example
- [ ] `portfolio-projects-example.html` - Project cards grid example
- [ ] `README-template.md` - Markdown template for documentation

**Tailwind CSS Offline Backup**:
- [ ] `tailwind-cdn-3.3.0.js` - Local copy of Tailwind (in case CDN blocked)
- [ ] `tailwind-components-cheatsheet.pdf` - Printed reference of common patterns
- [ ] `tailwind-utilities-reference.pdf` - All utility classes listed

**Example Portfolios** (3-5 complete examples):
- [ ] `example-portfolio-minimal.html` - Clean, simple design
- [ ] `example-portfolio-colorful.html` - Bold gradient design
- [ ] `example-portfolio-professional.html` - Corporate style
- [ ] Screenshots of each example (mobile, tablet, desktop)

**Placeholder Images**:
- [ ] 10+ generic project screenshots (restaurant, landing page, form examples)
- [ ] Placeholder profile photos (if students don't have their own)
- [ ] All images in `/backup-images/` folder on USB

**Content Guidelines**:
- [ ] `portfolio-sections-checklist.pdf` - Printable checklist
- [ ] `professional-portfolio-guide.pdf` - Writing professional content guide
- [ ] `skills-translation-guide.pdf` - Service industry to tech skills
- [ ] `code-review-checklist.pdf` - Peer review structure

**Installation Instructions**:
- [ ] `SETUP.md` - How to access files from USB if local server fails
- [ ] Directory structure diagram (where files should go)

**Location**: Keep USB drive with instructor at all times. Label clearly: "Day 15 Backup Materials - INSTRUCTOR ONLY"

---

## 🚨 Technology Failure Scenarios

### Scenario 1: Ollama AI Server Down (chatPCC not responding)

**Detection**:
- Students report chatPCC gives errors
- `http://localhost:11434` doesn't load
- AI queries timeout or fail

**Immediate Response**:

1. **Announce to class** (don't panic students):
   "Our local AI server is having issues. We'll continue using printed references and peer support. You can still build your portfolios!"

2. **Switch to backup resources**:
   - Distribute printed Tailwind cheatsheets (one per student)
   - Project example portfolios on USB → load on instructor screen
   - Emphasize use of Student Guide (has all examples)

3. **Adjust teaching strategy**:
   - MORE instructor demos (you become the AI assistant)
   - MORE peer collaboration (students help each other debug)
   - Use example code from USB (copy-paste starter templates)

4. **What students CAN still do**:
   - Build portfolio using examples (all code in Student Guide)
   - Copy Tailwind patterns from cheatsheet
   - Debug with partner (pair programming)
   - Test responsive design (DevTools doesn't need AI)
   - Write content (About Me, project descriptions)

5. **What to defer until tomorrow**:
   - Advanced Tailwind customization (if stuck)
   - Complex debugging (can troubleshoot tomorrow when AI back)

**Communication to Students**:
```
"Here's the plan while our AI server is down:

1. Use your Student Guide - it has ALL the Tailwind examples you need
2. Use the printed cheatsheet for quick reference
3. Look at the example portfolios I'm showing on screen
4. Ask your partner first, then me if you're stuck
5. Focus on getting STRUCTURE working today - we can polish tomorrow

You've got everything you need. Let's build!"
```

**Testing the Fix** (while students work):
- Restart Ollama service: `ollama serve` in terminal
- Check if port 11434 is accessible
- Test with simple query: `curl http://localhost:11434/api/tags`
- If still broken: Document issue, fix after class

---

### Scenario 2: Internet Down (Tailwind CDN fails to load)

**Detection**:
- No Tailwind styling appears (plain HTML)
- CDN script doesn't load in browser console
- `cdn.tailwindcss.com` unreachable

**Immediate Response**:

1. **Don't panic - you have local backup**:
   - Copy `tailwind-cdn-3.3.0.js` from USB to shared folder
   - Update all student files to use local copy instead of CDN

2. **Quick fix for all students** (demo on screen):

**Change FROM** (CDN version):
```html
<script src="https://cdn.tailwindcss.com"></script>
```

**Change TO** (local version):
```html
<script src="/shared/backup/tailwind-cdn-3.3.0.js"></script>
```

3. **Alternative if shared folder doesn't work**:
   - Students copy local Tailwind file to their project folder
   - Use relative path: `<script src="./tailwind-cdn-3.3.0.js"></script>`

4. **Verify it's working**:
   - Test on instructor machine first
   - Student test: Add `class="bg-red-500"` to body, should see red background
   - If red shows up = Tailwind is working

**What students can continue doing**:
- Everything! Tailwind works offline with local copy
- All development happens locally (no internet required)

**What won't work** (acceptable for Tier 2):
- Deploying to live server (defer to Week 4)
- Accessing external documentation (use printed references)
- Downloading additional images (use placeholders from USB)

---

### Scenario 3: Student Stuck on Content (Can't Write About Themselves)

**Detection**:
- Student staring at blank About Me section for >10 minutes
- Student asks "What should I write?"
- Student has generic/vague content ("I'm learning to code")

**Immediate Response**:

1. **Use interview technique** (ask questions, they answer, you help them write):

**Instructor Script**:
"Let me ask you some questions to help you write your About Me section:

- What did you do before Persevere? [Listen to their answer]
- What did you like about that job? [Listen]
- What was challenging about it? [Listen]
- Why did you decide to learn web development? [Listen]
- What have you built so far? [Listen]
- What are you excited to build next? [Listen]

Okay, now let's turn those answers into your About Me section..."

2. **Build their paragraph together**:

**Example conversation**:

Student: "I worked at Chipotle for 3 years."
Instructor: "Great! What did you do there?"
Student: "I was a line worker, made burritos, sometimes trained new people."
Instructor: "Perfect. Write this: 'I spent 3 years at Chipotle, where I prepared orders and trained new team members.' Keep going - what skills did you learn?"
Student: "I learned to work fast and stay organized during lunch rush."
Instructor: "Excellent. Add: 'That experience taught me to stay organized and perform under pressure - skills I bring to web development.'"

**Continue until they have 2-3 paragraphs written.**

3. **Provide content template** (from USB):

```
TEMPLATE: Fill in the blanks

I'm [Your Name], a web developer with a background in [industry].
I spent [X years] working as a [job title] where I [main responsibility].

That experience taught me [transferable skill 1], [skill 2], and [skill 3]
- all of which I apply to web development today.

I've built [number] responsive websites using HTML5, CSS3, and Tailwind CSS.
I'm excited to join a team where I can [contribute/grow/learn].
```

**Show this template, help them fill in each blank.**

4. **Show example** (from backup materials):

Read a good About Me example out loud, then say:
"See how they connected restaurant work to web development? Now you try with YOUR background."

**What NOT to do**:
- ❌ Don't write it FOR them (they need to learn)
- ❌ Don't let them copy example word-for-word (needs to be their voice)
- ❌ Don't move on until they have SOMETHING written (even if imperfect)

---

### Scenario 4: Design Paralysis (Student Can't Choose Colors/Layout)

**Detection**:
- Student has tried 20+ color combinations (still not happy)
- Student keeps starting over (never finishing)
- Student says "I don't know what looks good"

**Immediate Response**:

1. **Set a constraint** (removes choice paralysis):

**Instructor Script**:
"I'm going to make this easy for you. Pick ONE:

Option A: Blue gradient (blue-500 → purple-600)
Option B: Green gradient (green-500 → teal-600)
Option C: Gray + accent (gray-800 background + blue-500 button)

You have 30 seconds to pick. Go!"

[Student picks one]

"Perfect! Stick with that choice for the rest of today. You can change it tomorrow if you want, but TODAY you're committed. Now let's build."

2. **Use a proven example**:

"Look at this example portfolio [show one from USB]. Copy the STRUCTURE and COLOR SCHEME exactly. Change the CONTENT to be yours. Structure + colors = proven to work. Your content = makes it unique."

3. **Emphasize DONE over PERFECT**:

"Your goal today is a WORKING portfolio, not a PERFECT portfolio. Version 1 means there will be Version 2, 3, 4, 5. Get it working today, make it beautiful over time.

Professional developers ship 'good enough' and iterate. Perfectionists never ship."

4. **Set micro-deadlines**:

"You have 5 minutes to pick colors. After 5 minutes, whatever you have is what you're using. Ready? Timer starts now."

[Set visible timer on screen]

**What NOT to do**:
- ❌ Don't let them keep experimenting indefinitely
- ❌ Don't say "it's up to you" (too much choice = paralysis)
- ❌ Don't let them compare to professional portfolios (unrealistic standard)

---

### Scenario 5: No Project Screenshots (Student Has No Images)

**Detection**:
- Student's project cards have no images
- Student says "I don't have any screenshots"
- Student's previous projects aren't accessible

**Immediate Response**:

1. **Use placeholder images** (from USB):

"No problem! I have placeholder images you can use today. Tomorrow we'll replace them with screenshots of YOUR actual projects."

- Copy placeholder images from USB to student's images folder
- Use generic: `restaurant-placeholder.jpg`, `portfolio-placeholder.jpg`, `website-placeholder.jpg`
- Student adds to project cards with `<img src="./images/restaurant-placeholder.jpg" alt="Restaurant Website">`

2. **Take screenshots NOW** (if projects are accessible):

**Quick screenshot process**:
- Student opens their Week 1-2 projects in browser
- Press F11 (fullscreen, hides browser UI)
- Take screenshot:
  - Windows: Win + Shift + S
  - Mac: Cmd + Shift + 4
- Save to portfolio `images/` folder
- Add to project card

3. **Use description instead of image** (backup plan):

If no images available and placeholders don't work:

```html
<div class="bg-gray-200 p-8 rounded-lg">
  <p class="text-gray-600 italic text-center">
    Restaurant Website<br>
    HTML5 | CSS3 | Flexbox<br>
    Screenshot coming soon
  </p>
</div>
```

This creates a gray placeholder box with text description. Not ideal, but better than broken images.

4. **Assign as homework**:

"Tonight, take screenshots of your Week 1-2 projects and bring them on a USB drive tomorrow. We'll add them to your portfolio first thing."

**What NOT to do**:
- ❌ Don't let them skip images entirely (portfolios need visuals)
- ❌ Don't use random Google Images (copyright issues + unprofessional)
- ❌ Don't let them delay portfolio completion (use placeholders, replace later)

---

## 📄 Paper-Based Backup Exercises (If All Technology Fails)

**Scenario**: Power outage, no computers, no projector - but class must continue

**These exercises work with just paper, pencils, and printed handouts:**

---

### Exercise 1: Portfolio Section Planning (30 minutes)

**Materials**: Printed worksheet (create from template below)

**Worksheet**:
```
PORTFOLIO SECTION PLANNING

HERO SECTION:
My name: _________________________________
My title: _________________________________
My tagline (one sentence): __________________________________
_________________________________________________________

ABOUT ME:
Paragraph 1 (who I am now):
_________________________________________________________
_________________________________________________________

Paragraph 2 (where I came from):
_________________________________________________________
_________________________________________________________

Paragraph 3 (my journey to tech):
_________________________________________________________
_________________________________________________________

PROJECTS (list 3-5):
1. Project name: _________________ Technologies: _______________
   Description: ________________________________________________

2. Project name: _________________ Technologies: _______________
   Description: ________________________________________________

3. Project name: _________________ Technologies: _______________
   Description: ________________________________________________

SKILLS (list 5 technical + 5 professional):
Technical:                    Professional:
1. ____________________      1. ____________________
2. ____________________      2. ____________________
3. ____________________      3. ____________________
4. ____________________      4. ____________________
5. ____________________      5. ____________________

CONTACT INFO:
Email: _________________________________
GitHub: _________________________________
LinkedIn: _________________________________
```

**Activity**: Students fill out worksheet with their portfolio content. When computers are back, they transfer this to HTML.

---

### Exercise 2: About Me Writing Workshop (45 minutes)

**Materials**: Printed "About Me" examples (good vs poor), blank paper

**Process**:

1. **Read examples** (instructor reads aloud, students follow on printed handout)
   - Read 1 poor example (vague, apologetic, casual)
   - Read 3 good examples (specific, confident, professional)

2. **Identify what makes them good**:
   - Students underline/highlight effective phrases
   - Discuss: What makes Example 1 better than the poor example?

3. **Draft YOUR About Me** (20 minutes):
   - Students write on blank paper
   - Use 3-paragraph structure (background → journey → next step)
   - Instructor circulates, helps students who are stuck

4. **Pair & Share** (15 minutes):
   - Partner A reads their About Me to Partner B
   - Partner B gives feedback (2 things that work + 1 suggestion)
   - Switch roles

5. **Revise** (10 minutes):
   - Students incorporate feedback
   - Rewrite for clarity and professionalism

**Outcome**: When computers return, students have polished About Me content ready to type into their portfolio.

---

### Exercise 3: Skills Brainstorming (20 minutes)

**Materials**: Printed Skills Translation Diagram, blank paper

**Activity**:

1. **List your service industry job**:
   - Write your job title
   - List 5 things you did in that job

2. **Translate each to tech skill** (use diagram):
   - Customer service → User experience (UX)
   - Problem-solving → Debugging
   - Multitasking → Project management
   - Communication → Documentation
   - Teamwork → Collaboration

3. **Write your Skills section**:
   - Organize into Technical Skills and Professional Skills
   - Use specific examples (not generic "hard worker")

**Outcome**: Students have complete Skills section content ready to add to portfolio.

---

### Exercise 4: Portfolio Wireframe Sketch (30 minutes)

**Materials**: Blank paper, pencils, rulers (optional)

**Activity**:

1. **Sketch mobile layout** (phone width):
   ```
   ┌─────────┐
   │  HERO   │
   ├─────────┤
   │ ABOUT   │
   ├─────────┤
   │ SKILLS  │
   ├─────────┤
   │PROJECT 1│
   ├─────────┤
   │PROJECT 2│
   ├─────────┤
   │CONTACT  │
   └─────────┘
   ```
   - Everything stacks vertically (1 column)

2. **Sketch desktop layout** (wide screen):
   ```
   ┌───────────────────────────┐
   │         HERO              │
   ├───────────────────────────┤
   │  ABOUT  │  SKILLS         │
   ├───────────────────────────┤
   │ PROJ 1  │ PROJ 2 │ PROJ 3│
   ├───────────────────────────┤
   │        CONTACT            │
   └───────────────────────────┘
   ```
   - Sections side-by-side (multi-column)

3. **Annotate with Tailwind classes**:
   - Write class names next to sections
   - Example: "Hero: bg-gradient-to-r from-blue-500 to-purple-600"

**Outcome**: Students understand responsive layout before implementing in code.

---

### Exercise 5: Portfolio Critique & Peer Review (30 minutes)

**Materials**: Printed Code Review Checklist, printed example portfolios

**Activity**:

1. **Review Example Portfolio A** (whole class):
   - Instructor shows printed example
   - Students use checklist to review
   - Discuss: What's good? What needs improvement?

2. **Pair Review** (15 minutes):
   - Each pair gets a different printed example portfolio
   - Use checklist to identify 3 strengths + 3 improvements
   - Write feedback on paper

3. **Share findings** (10 minutes):
   - Each pair shares one strength and one improvement they found
   - Class discusses: What makes a portfolio professional?

**Outcome**: Students learn peer review process and what to look for, ready to review real portfolios when computers return.

---

## 🔧 Essential Supplies Checklist (Keep in Classroom)

**Print Shop Essentials** (prepare ahead, keep in filing cabinet):

- [ ] 30 copies: Portfolio Sections Checklist (4 pages each)
- [ ] 30 copies: Professional Portfolio Guide (5 pages each)
- [ ] 30 copies: Skills Translation Diagram (2 pages each)
- [ ] 30 copies: Tailwind Component Patterns Reference (3 pages each)
- [ ] 30 copies: Code Review Checklist (2 pages each)
- [ ] 10 copies: Example Portfolio - Good (3 examples, 2 pages each)
- [ ] 10 copies: Example Portfolio - Poor (1 example, 1 page)
- [ ] 50 sheets: Blank lined paper (for writing exercises)
- [ ] 30 sheets: Blank printer paper (for wireframe sketches)

**Physical Supplies**:
- [ ] Pencils/pens (enough for all students)
- [ ] Rulers (for wireframe sketching - 10-15 shared)
- [ ] Highlighters (5-10 for students to share)
- [ ] Clipboards (if students don't have desks)
- [ ] Whiteboard markers (4-5 colors)
- [ ] Eraser for whiteboard

**Technology Backups**:
- [ ] 2 USB drives (primary + backup) with all files
- [ ] External hard drive with portfolio examples
- [ ] Printed network setup guide (for troubleshooting)
- [ ] Instructor laptop (charged, ready to use)

---

## 🎯 Sprint Review Backup Plan

**Note**: According to Pacing Guide, Day 15 is NOT a Sprint Review day - Sprint 2 continues through Week 4. However, if students finish early and want to showcase portfolios, use this informal review structure:

### Informal Portfolio Showcase (15 minutes max)

**If time permits and students want to share**:

1. **Volunteer Presentations** (not required):
   - 2-3 students volunteer to show their portfolio (1-2 minutes each)
   - Quick demo: "This is my hero section, here are my projects, this is responsive design"
   - Class gives positive feedback only (save critiques for peer review)

2. **Gallery Walk** (alternative if projector fails):
   - Students keep portfolios open on their screens
   - Walk around classroom, look at each other's work
   - Leave sticky notes with positive comments

3. **Keep it Light** (this is NOT formal Sprint Review):
   - No pressure - participation is optional
   - Focus on celebration, not evaluation
   - Formal Sprint Review happens at end of Week 4 (Day 20)

**If no time / technology issues**:
- Skip showcase entirely
- Focus on completing portfolios and submitting
- Showcase can happen informally tomorrow (Day 16)

---

## 📞 Emergency Contacts & Resources

### Technical Support

**Local AI Server Issues**:
- IT Contact: __________________________
- Restart command: `ollama serve`
- Logs location: `/var/log/ollama/`

**Network/Internet Issues**:
- IT Contact: __________________________
- Alternative: Use mobile hotspot (if available)

**Moodle Issues**:
- Moodle Admin: __________________________
- Backup submission: Email to instructor + upload tomorrow

**Git/GitLab Issues**:
- Git Admin: __________________________
- Alternative: Local commits only, push tomorrow

### Vendor Support (if Tier 2 infrastructure fails)

**Ollama Support**:
- Documentation: https://ollama.ai/docs (print and keep on hand)
- GitHub Issues: https://github.com/ollama/ollama/issues
- Community Discord: [if available locally]

**Tailwind CSS**:
- Offline docs location: `/docs/tailwind/` (if installed)
- Printed cheatsheet: In filing cabinet
- CDN alternatives: jsDelivr, unpkg (if one CDN fails, try another)

---

## 📝 Post-Incident Report Template

**If you had to use backup materials, document it for future improvement:**

### Incident Report - Day 15 Portfolio Development

**Date**: ________________
**Time**: ________________
**Duration of Issue**: ________________

**What Failed**:
- [ ] Ollama AI server
- [ ] Internet/network
- [ ] Tailwind CDN
- [ ] Git/GitLab server
- [ ] Moodle LMS
- [ ] Power outage
- [ ] Other: ____________________

**Root Cause** (if known):
_________________________________________________________________________

**Backup Strategy Used**:
- [ ] USB drive materials
- [ ] Printed handouts
- [ ] Paper-based exercises
- [ ] Local file copies
- [ ] Other: ____________________

**Impact**:
- Number of students affected: ______
- Instructional time lost: ______ minutes
- Learning objectives still achieved: Yes / No / Partial

**What Worked Well**:
_________________________________________________________________________
_________________________________________________________________________

**What Could Be Improved**:
_________________________________________________________________________
_________________________________________________________________________

**Recommendations for Future**:
_________________________________________________________________________
_________________________________________________________________________

**Follow-Up Actions**:
- [ ] Fix technical issue (assigned to: ____________)
- [ ] Update backup materials (what needs updating: _____________)
- [ ] Add to backup checklist (new item: _____________)
- [ ] Train students on backup procedures

**Reported by**: ____________________
**Date Submitted**: ____________________

---

## ✅ Final Backup Readiness Check (Day Before Class)

**Instructor**: Complete this checklist the day before Day 15:

### Technology Verification (30 minutes before students arrive)

- [ ] Ollama AI server running: `curl http://localhost:11434/api/tags`
- [ ] Tailwind CDN loads: Open browser, test `https://cdn.tailwindcss.com`
- [ ] GitLab/Git server accessible: `git ls-remote` on test repo
- [ ] Moodle LMS loads: Navigate to Day 15 assignments
- [ ] Projector/screen working
- [ ] Instructor computer functional
- [ ] Student computers turned on and logged in

### Backup Materials Verification

- [ ] USB drive 1 (primary) has all files, tested
- [ ] USB drive 2 (backup) has all files, tested
- [ ] Printed materials in filing cabinet (all checklists and guides)
- [ ] Example portfolios accessible (USB + shared folder)
- [ ] Tailwind local copy ready (`tailwind-cdn-3.3.0.js` on shared drive)
- [ ] Placeholder images folder ready (10+ generic screenshots)

### Physical Supplies Check

- [ ] Whiteboard markers work (test each one)
- [ ] Pencils/pens available for all students
- [ ] Paper available (lined + blank)
- [ ] Printed handouts (30 copies of each key material)

### Contingency Plan Ready

- [ ] Know location of all backup materials
- [ ] Have emergency lesson plan printed (paper-based exercises)
- [ ] IT contact numbers saved in phone
- [ ] Alternative activities prepared (if total tech failure)

**If ANY item is unchecked**: Fix before class starts. Don't let students arrive with broken technology.

---

**Document Version**: 1.0
**Created**: November 7, 2025
**For**: Phase 1 Week 3 Day 15 - Portfolio V1 Development Backup Plan
**Tier**: 2 (Limited Internet, Local Infrastructure)
**Critical Importance**: This backup plan keeps class functional when technology fails
