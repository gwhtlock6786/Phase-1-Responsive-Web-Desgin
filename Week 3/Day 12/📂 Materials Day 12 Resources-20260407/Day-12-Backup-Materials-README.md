# Day 12 Backup Materials README

**Emergency Preparedness Guide for Technology Failures**

This guide prepares instructors for technology failures during Day 12 (Advanced CSS Styling). All scenarios include detection, response, adjustment, and communication strategies.

---

## USB Backup Checklist

**Prepare BEFORE Day 12 (on USB drive and local storage):**

- [ ] Student Guide - Day 12 (PDF and Markdown)
- [ ] CSS Variables Transitions Reference (PDF)
- [ ] CSS Animations Guide (PDF)
- [ ] Timing Functions Diagram (PDF)
- [ ] Lesson Plan - Day 12 (PDF)
- [ ] Animated components starter template (HTML)
- [ ] Solution code (instructor only - components.html + animations.css)
- [ ] 5+ example animation code snippets (formatted for easy copying)
- [ ] Paper-based backup exercises (PDF) - see below
- [ ] CSS animation reference poster (large print PDF)
- [ ] Student roster with checkboxes (for manual progress tracking)

**Storage Locations:**
1. Instructor USB drive (primary)
2. Classroom computer desktop (secondary)
3. Printed copies in folder (tertiary)
4. Second instructor USB drive (if available)

---

## Technology Failure Scenarios

### Scenario 1: Ollama AI Down

**Detection:**
- Students report "Can't connect to chatPCC"
- `http://localhost:11434` returns error
- AI queries timeout or fail

**Response (Immediate - 2 minutes):**
1. Verify Ollama service status on server
2. Attempt quick restart: `ollama serve` in terminal
3. If not fixed in 2 minutes, proceed with workaround

**Adjustment (Workaround):**
- **Instructor becomes AI**: Students raise hands, instructor provides AI-style answers
- **Peer teaching emphasized**: "Work with your partner to debug"
- **Printed reference materials**: Rely heavily on handouts
- **Live coding examples**: Instructor demonstrates more solutions on projector
- **Simplified requirements**: Reduce project complexity if time lost

**Communication Script:**
> "Class, our AI assistant is having technical difficulties today. Here's the plan: I'll be your AI - raise your hand with specific questions and I'll help debug your code. Also, use your printed reference materials and work closely with your pair partner. We can still create amazing animations without AI!"

**Time Impact**: +15 minutes (more instructor questions)
**Adjust by**: Shortening project work time OR skipping advanced stretch goals

---

### Scenario 2: Live Server Extension Issues

**Detection:**
- "Go Live" button not working in VS Code
- Changes don't update in browser
- Browser shows old cached version

**Response (Immediate - 1 minute):**
1. Try reloading VS Code window: Ctrl+Shift+P → "Reload Window"
2. If not fixed, switch to manual file opening

**Adjustment (Workaround):**
- **Manual file opening**: Right-click HTML file → Open with → Chrome
- **Manual refresh**: Students press F5 or Ctrl+R after each save
- **Teach file paths**: Good learning opportunity for understanding file:// URLs

**Communication Script:**
> "Live Server isn't cooperating today, so we're going old-school. Open your HTML file directly in Chrome by right-clicking it in VS Code and choosing 'Reveal in File Explorer', then double-click to open in browser. After each save, press F5 to refresh. This is actually how developers worked before Live Server existed!"

**Time Impact**: +5 minutes (initial setup)
**Adjust by**: Students adapt quickly, minimal impact

**Student Instruction Card (write on board):**
```
When Live Server breaks:
1. Save your HTML/CSS (Ctrl+S)
2. Find file in file explorer
3. Double-click to open in browser
4. After changes, press F5 to refresh
```

---

### Scenario 3: Internet Down (Tier 2 Considerations)

**Detection:**
- Can't access Moodle
- Git push fails
- Online docs unreachable

**Response (Immediate - 1 minute):**
1. Verify if local network down or just internet gateway
2. Check if GitLab CE (local) is still accessible
3. Confirm local documentation mirrors still work

**Adjustment (Workaround):**
- **All CSS works offline**: No external dependencies for animations!
- **Local Git only**: Commit locally, push later when internet returns
- **Moodle submission delayed**: Collect files on USB drive instead
- **Local docs**: Use pre-downloaded MDN CSS documentation
- **Printed materials**: Primary resource for syntax reference

**Communication Script:**
> "Internet is down but good news - CSS animations work 100% offline! Save your work locally and commit to Git as usual. We'll collect project files on USB drives instead of Moodle. You can push your Git commits later when internet returns. Today's work continues exactly as planned."

**Time Impact**: None (CSS is fully offline-capable)
**Adjust by**: Modified submission process only

---

### Scenario 4: Projector Failure

**Detection:**
- Projector won't turn on
- No signal from instructor computer
- Bulb burned out

**Response (Immediate - 3 minutes):**
1. Try cable reseat and power cycle
2. Check input source selection
3. If not fixed in 3 minutes, switch to whiteboard

**Adjustment (Workaround):**
- **Whiteboard instruction**: Draw CSS syntax and animation timelines
- **Walk-around teaching**: Show examples on instructor laptop to small groups
- **Student-led demos**: Students screenshare on their monitors for peers
- **Pair programming emphasized**: Students follow along with partner's screen
- **Printed code examples**: Distribute handouts with all code examples

**Communication Script:**
> "Projector decided to take the day off! Here's how we'll adapt: I'm going to draw the CSS examples on the whiteboard, and I'll walk around showing animations on my laptop to small groups. Pair up with your neighbor - one person can code while the other reads from the printed guide, then switch. This is actually great pair programming practice!"

**Time Impact**: +20 minutes (slower instruction without visual aid)
**Adjust by**:
- Shorten conceptual explanation (Part 1 - 90min → 70min)
- Combine some code-along examples
- Focus on most important concepts only

**Whiteboard Setup:**
```
┌─────────────────────────────────────┐
│  CSS VARIABLES                      │
│  :root {                            │
│    --color: value;                  │
│  }                                  │
│  element { background: var(--color);}│
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│  TRANSITIONS                        │
│  .element {                         │
│    transition: all 0.3s ease;       │
│  }                                  │
│  .element:hover {                   │
│    transform: translateY(-5px);     │
│  }                                  │
└─────────────────────────────────────┘
```

---

### Scenario 5: Student Computer Crash

**Detection:**
- Student raises hand with frozen/crashed computer
- Blue screen, black screen, or unresponsive system
- VS Code won't open or crashes repeatedly

**Response (Immediate - 2 minutes):**
1. Attempt quick restart (may lose unsaved work)
2. Check if Git has recent commits (can recover work)
3. If student has USB backup, use spare computer

**Adjustment (Individual Student):**
- **Spare computer**: Swap to backup machine if available
- **Partner's computer**: Share with pair programming partner temporarily
- **Paper planning**: Student plans/pseudocodes on paper while computer restarts
- **Catch-up code**: Provide starter code to help student catch up

**Communication (To Student):**
> "Computer issues happen. Let's get you on the spare machine. Do you have recent Git commits we can pull from? If not, I have the starter template you can use to catch up. Work with [partner name] while we get you set up."

**Time Impact**: 10-15 minutes for that student (others continue)
**Follow-up**:
- Teach importance of frequent commits (disaster recovery)
- Check student's computer after class for recurring issues

---

### Scenario 6: Multiple Simultaneous Failures (Worst Case)

**Detection:**
- Internet down + Projector broken + Ollama down = "Perfect storm"
- Multiple critical systems failing at once

**Response (Immediate - 5 minutes):**
1. Assess which systems are down
2. Prioritize workarounds (CSS works offline, so continue)
3. Gather all printed materials

**Adjustment (Major Pivot):**
- **Whiteboard + Printed Materials**: Primary instruction method
- **Paper-based exercises**: Use backup exercises below
- **Small group instruction**: Teach concepts to groups of 3-4 students
- **Extended work time**: Less lecture, more hands-on with printed examples
- **Simplified projects**: Reduce requirements to accommodate limitations

**Communication Script:**
> "We're having a rough technology day - multiple systems are down. But here's the thing: CSS animations are just code, and code can be written anywhere. We're going back to basics with whiteboards and printed materials. You'll actually learn this BETTER because you'll focus on understanding syntax instead of relying on AI or copying from the screen. Let's embrace this challenge!"

**Time Impact**: +30 minutes (significant slowdown)
**Adjust by**:
- Skip advanced examples (pulse animations, staggered delays)
- Focus on core concepts (variables, transitions, one keyframe example)
- Reduce project requirements: 2 components instead of 5
- Accept handwritten CSS (photograph and submit later)

---

## Paper-Based Backup Exercises

**Use these when technology is unavailable or students need offline practice.**

### Exercise 1: CSS Animation Storyboard (20 minutes)

**Materials Needed**: Blank paper, pencils, printed example animations

**Instructions**:
> "Draw a storyboard for a loading spinner animation. Show at least 4 frames (keyframes) of the animation from 0% to 100%. Label each frame with what CSS properties change."

**Example Template:**
```
Frame 1 (0%):        Frame 2 (33%):       Frame 3 (66%):       Frame 4 (100%):
┌──────┐            ┌──────┐            ┌──────┐            ┌──────┐
│  ●   │            │   ●  │            │    ● │            │     ●│
│      │            │      │            │      │            │      │
└──────┘            └──────┘            └──────┘            └──────┘
rotate(0deg)        rotate(120deg)      rotate(240deg)      rotate(360deg)
```

**Learning Objective**: Understand keyframe progression and planning animations before coding

**Answer Key**: Any storyboard showing clear progression with labeled CSS properties (rotate, scale, opacity, translateY, etc.)

---

### Exercise 2: Timing Function Matching Game (15 minutes)

**Materials Needed**: Printed timing function cards (cut into sets)

**Setup**: Create card pairs with timing function name on one card and description on the other.

**Cards:**
```
┌─────────────┐    ┌─────────────────────────────┐
│   linear    │    │ Constant speed throughout   │
└─────────────┘    └─────────────────────────────┘

┌─────────────┐    ┌─────────────────────────────────────┐
│    ease     │    │ Slow start, fast middle, slow end   │
└─────────────┘    └─────────────────────────────────────┘

┌─────────────┐    ┌───────────────────────────┐
│  ease-in    │    │ Slow start, fast end      │
└─────────────┘    └───────────────────────────┘

┌─────────────┐    ┌───────────────────────────┐
│  ease-out   │    │ Fast start, slow end      │
└─────────────┘    └───────────────────────────┘

┌─────────────┐    ┌─────────────────────────────┐
│ease-in-out  │    │ Slow both start and end     │
└─────────────┘    └─────────────────────────────┘
```

**Instructions**: Shuffle cards. Students match timing function with correct description. Then match to use case cards (spinner, button hover, modal, etc.)

**Learning Objective**: Memorize timing functions and when to use each

**Answer Key**:
- linear → spinner, progress bar
- ease → general purpose
- ease-in → exits, closing
- ease-out → entrances, buttons
- ease-in-out → smooth movements

---

### Exercise 3: Design a Hover Effect on Paper (25 minutes)

**Materials Needed**: Printed card template, colored pencils

**Template:**
```
┌────────────────────────────────────────────────┐
│  Menu Card Design                              │
│                                                │
│  NORMAL STATE:                                 │
│  ┌──────────────────────┐                     │
│  │                      │                     │
│  │  [Draw your card]    │                     │
│  │                      │                     │
│  └──────────────────────┘                     │
│                                                │
│  HOVER STATE:                                  │
│  ┌──────────────────────┐                     │
│  │                      │                     │
│  │  [Draw hover effect]  │                     │
│  │                      │                     │
│  └──────────────────────┘                     │
│                                                │
│  CSS PROPERTIES THAT CHANGE:                   │
│  • transform: _____________________            │
│  • box-shadow: _____________________           │
│  • background-color: ________________          │
│  • Other: ____________________________         │
│                                                │
│  TRANSITION DURATION: _______ seconds          │
│  TIMING FUNCTION: _____________                │
└────────────────────────────────────────────────┘
```

**Instructions**:
> "Design a restaurant menu card hover effect on paper. Draw the normal state and hover state. Show what changes (position, size, color, shadow). Write the CSS properties you'd use below each drawing."

**Learning Objective**: Plan CSS before coding, understand transition properties

**Example Answer**:
- Normal: flat card with border
- Hover: card lifted up (translateY -8px), larger (scale 1.05), shadow underneath, border color change
- Duration: 0.3s
- Timing: ease-out

---

### Exercise 4: Keyframes Sequencing Exercise (20 minutes)

**Materials Needed**: Printed sequencing cards

**Setup**: Cards showing different keyframe percentages and properties. Students arrange in correct order.

**Cards (scrambled):**
```
┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│  50% {           │  │  0% {            │  │  100% {          │
│    opacity: 0.5; │  │    opacity: 0;   │  │    opacity: 1;   │
│    scale: 1.05;  │  │    scale: 1;     │  │    scale: 1;     │
│  }               │  │  }               │  │  }               │
└──────────────────┘  └──────────────────┘  └──────────────────┘
```

**Instructions**:
> "Arrange these keyframe cards in the correct order (0%, 50%, 100%). Then describe what animation this creates in plain English."

**Learning Objective**: Understand keyframe ordering and animation flow

**Answer Key**:
- Order: 0% → 50% → 100%
- Description: "Element fades in from invisible to visible, growing to 105% size halfway through, then shrinking back to normal by the end."

---

### Exercise 5: Transition vs Animation Decision Tree (15 minutes)

**Materials Needed**: Printed decision tree worksheet

**Worksheet:**
```
For each scenario, circle TRANSITION or ANIMATION and explain why:

1. Button changes color when mouse hovers over it
   TRANSITION  /  ANIMATION
   Why? _______________________________________________

2. Loading spinner rotates continuously
   TRANSITION  /  ANIMATION
   Why? _______________________________________________

3. Page content fades in when website loads
   TRANSITION  /  ANIMATION
   Why? _______________________________________________

4. Link underline appears on hover
   TRANSITION  /  ANIMATION
   Why? _______________________________________________

5. "New!" badge pulses bigger and smaller repeatedly
   TRANSITION  /  ANIMATION
   Why? _______________________________________________

6. Card shadow appears smoothly when hovering
   TRANSITION  /  ANIMATION
   Why? _______________________________________________
```

**Learning Objective**: Distinguish between when to use transitions vs keyframe animations

**Answer Key**:
1. TRANSITION - Simple A-to-B change on interaction
2. ANIMATION - Continuous, repeating action
3. ANIMATION - Happens on page load (not user interaction)
4. TRANSITION - Simple hover effect
5. ANIMATION - Multi-step, repeating sequence
6. TRANSITION - Simple property change on hover

---

## Essential Supplies Checklist

**Print and laminate these for classroom:**

- [ ] **CSS Syntax Reference Poster** (24" x 36")
  - Variables: `:root { --name: value; }`
  - Transitions: `transition: property duration timing;`
  - Keyframes: `@keyframes name { 0% { } 100% { } }`
  - Common mistakes highlighted in red

- [ ] **Timing Functions Visual Chart** (11" x 17")
  - All 5 timing functions with speed graphs
  - Restaurant door analogies
  - Use case examples

- [ ] **Transform Quick Reference Card** (8.5" x 11")
  - translateX(), translateY(), translate()
  - scale(), scaleX(), scaleY()
  - rotate()
  - Combining transforms on one line

**Physical Materials:**
- [ ] Whiteboard markers (black, red, blue, green)
- [ ] Large sticky notes for student notes
- [ ] Index cards for sequencing exercises
- [ ] Colored pencils for storyboarding
- [ ] Blank printer paper (for paper exercises)
- [ ] USB drives (2-3 for file collection if Moodle down)
- [ ] Clipboard for instructor verification checklist

**Emergency Contact Info:**
- IT Support: _______________
- Backup Instructor: _______________
- Facility Manager: _______________

---

## During Technology Failures: Instructor Mindset

**Stay Calm**: Students take emotional cues from you. If you're stressed, they stress.

**Frame Positively**:
- ❌ "Everything's broken, this is a disaster"
- ✅ "This is great practice for real-world debugging! Developers face tech issues daily."

**Adapt Quickly**: Don't waste 20 minutes trying to fix - pivot to workaround in 2-3 minutes

**Celebrate Resilience**: "You all adapted so well to the projector being down. That flexibility is a crucial developer skill."

**Document**: Take notes on what failed and how you adapted (improves future response)

---

## Post-Failure Recovery

**After Class:**
- [ ] Test all systems before tomorrow
- [ ] Report failures to IT
- [ ] Update backup materials based on what worked/didn't
- [ ] Email students with any make-up submission instructions
- [ ] Prepare catch-up materials for students who fell behind

**Next Day:**
- [ ] Brief review of missed concepts (5-10 minutes)
- [ ] Offer office hours for students who struggled during outage
- [ ] Thank students for patience and adaptability
- [ ] Normal instruction continues

---

## Success Stories: Learning from Failure

**What students gain when technology fails:**
- Deeper understanding (can't rely on copy/paste)
- Problem-solving skills (adapt to constraints)
- Collaboration (help each other more)
- Appreciation for when tech works
- Real-world debugging experience

**Many students report:** "I actually understood it BETTER when we used the whiteboard because I couldn't zone out watching slides."

---

**Document Version**: 1.0
**Phase**: 1 - Digital Foundations
**Week**: 3
**Day**: 12
**Tier**: 2 (Limited Internet, Local Infrastructure)

**Keep this document accessible during Day 12. Technology WILL fail at some point - being prepared turns chaos into a learning opportunity.**
