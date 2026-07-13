# Day 18 Landing Page Verification Checklist

## Instructor Assessment Guide - Pair Programming Project

**Purpose**: Verify student pairs have completed landing page requirements and assess both technical quality and collaboration.

**Assessment Split**:
- **50% Technical Quality** (this checklist)
- **50% Collaboration** (see Day-18-Pair-Assignments-Template.md)

---

## Formative Assessment Checkpoints

Walk around and verify these checkpoints at the specified times throughout the day.

---

### Checkpoint 1: Pair Programming Roles Established (10:00 AM)

**Time**: 10:00 AM (45 minutes into project)

**What to look for**:

**Driver Behavior**:
- [ ] Sitting at keyboard, actively typing
- [ ] Speaking out loud what they're typing
- [ ] Pausing to listen to Navigator's suggestions
- [ ] Asking questions when unsure

**Navigator Behavior**:
- [ ] Sitting next to Driver (not behind or far away)
- [ ] Eyes on the screen, following along
- [ ] Giving verbal suggestions
- [ ] Referencing the client brief or materials

**Communication**:
- [ ] Both partners are talking (not silent)
- [ ] Respectful tone and language
- [ ] Asking questions and answering each other
- [ ] Working together, not independently

**Common Issues at This Checkpoint**:
| Issue | Quick Fix |
|-------|-----------|
| Silent pairing - no talking | Ask Navigator: "What is your Driver working on right now?" |
| Navigator disengaged (on phone) | Remind: "Navigator, can you check the client brief for the color scheme?" |
| Driver ignoring Navigator | Remind: "Driver, what is your Navigator suggesting?" |
| Wrong seating (behind each other) | Adjust: "Sit side-by-side so you can both see the screen" |

**Intervention needed if**:
- [ ] No communication happening after 10 minutes
- [ ] One person completely disengaged
- [ ] Conflict or frustration visible

---

### Checkpoint 2: First Role Switch Observed (10:00 AM + 2:30 PM)

**Time**: 10:00 AM and 2:30 PM (watch multiple switches)

**What to look for**:

**Before Switch**:
- [ ] Driver commits their code to Git
- [ ] Commit message includes both names
- [ ] Code is pushed to GitLab
- [ ] Both partners discuss what's done so far

**During Switch**:
- [ ] Students physically swap seats
- [ ] New Driver pulls latest code (`git pull`)
- [ ] Both partners review the code together before continuing
- [ ] New Navigator references client brief for next section

**After Switch**:
- [ ] New Driver takes control of keyboard
- [ ] New Navigator starts giving guidance
- [ ] Roles are clearly reversed from before

**Common Issues at This Checkpoint**:
| Issue | Quick Fix |
|-------|-----------|
| Forgot to commit before switching | Pause class, remind everyone to commit |
| Didn't pull latest code | Help new Driver: `git pull` before typing |
| Same person still driving | Enforce the switch: "Alex, you need to give Jordan the keyboard" |
| Awkward transition | Model it: "Jordan, what should we work on next?" |

**Intervention needed if**:
- [ ] Pair refuses to switch roles
- [ ] Git conflicts prevent switching (help resolve)
- [ ] Same person has driven for 2+ hours

---

### Checkpoint 3: Hero Section Complete (11:00 AM - 12:30 PM)

**Time**: Mid-morning (around 11:00 AM - 12:30 PM range)

**What to verify**:

**HTML Structure**:
- [ ] `<section>` or `<div>` with class/id for hero section
- [ ] Heading (h1) with business name or tagline
- [ ] Subheading or description text
- [ ] Call-to-action button (if required by brief)
- [ ] Background image or solid color background
- [ ] Semantic HTML (not all divs)

**CSS Styling**:
- [ ] Hero section has visible height (500px+ or 100vh)
- [ ] Text is readable (good contrast with background)
- [ ] Content is centered or positioned per client brief
- [ ] Background image displays correctly (no stretching/distortion)
- [ ] Call-to-action button is styled (colors, padding, hover effect)
- [ ] Matches client brief color scheme

**Responsive Behavior**:
- [ ] Text is readable on mobile (font-size appropriate)
- [ ] Background image adapts to screen size
- [ ] Button is tappable on mobile (adequate size)

**Common Issues at This Checkpoint**:
| Issue | Quick Fix |
|-------|-----------|
| Background image not showing | Check file path, check `background-image: url()` syntax |
| Text not visible on background | Add `color: white` or adjust contrast |
| Hero section has no height | Add `height: 100vh` or `min-height: 500px` |
| Content not centered | Suggest flexbox: `display: flex; justify-content: center; align-items: center;` |
| Button not styled | Remind to add padding, background-color, border-radius |

**Intervention needed if**:
- [ ] Still working on HTML structure (behind pace)
- [ ] Hero section completely missing at this time
- [ ] Stuck on background image for 15+ minutes

---

### Checkpoint 4: Mid-Project Progress Check (2:00 PM - 3:00 PM)

**Time**: Mid-afternoon (around 2:00 PM - 3:00 PM)

**What to verify**:

**Overall Progress**:
- [ ] Hero section is complete
- [ ] At least 2 additional sections started or complete
  - [ ] About section OR Services section OR Products section
  - [ ] Another content section
- [ ] Navigation bar exists (even if not fully styled)
- [ ] Footer started or complete

**Code Quality**:
- [ ] HTML is properly indented and organized
- [ ] CSS is organized (grouped by section)
- [ ] No major syntax errors
- [ ] Code has comments explaining sections
- [ ] Git history shows multiple commits from both partners

**Collaboration Evidence**:
- [ ] Git commit messages include both names
- [ ] At least 4-6 commits by this point
- [ ] Both partners have typed (check commit authors)

**Responsive Progress**:
- [ ] Started thinking about mobile layout
- [ ] May have added some media queries
- [ ] Testing in browser responsive mode

**Common Issues at This Checkpoint**:
| Issue | Quick Fix |
|-------|-----------|
| Way behind schedule (only hero done) | Help prioritize: "Focus on getting all sections with basic styling first, polish later" |
| Too focused on perfecting one section | Redirect: "Get all sections working, then come back to improve this one" |
| Not thinking about responsive | Remind: "Test your page at 375px width to see how it looks on mobile" |
| Git commits missing | Require: "Commit your current work right now before continuing" |
| Messy, disorganized code | Pause and clean up: "Take 10 minutes to organize and comment your code" |

**Intervention needed if**:
- [ ] Less than 50% complete at this checkpoint
- [ ] Major roadblocks preventing progress
- [ ] No Git commits in the past 2 hours
- [ ] Code is completely broken/not rendering

---

### Checkpoint 5: Responsive Verification (4:30 PM - 5:00 PM)

**Time**: Late afternoon (final hour)

**What to verify**:

**Desktop View** (1920px or 1440px width):
- [ ] Page looks good on large screens
- [ ] Content is not stretched awkwardly
- [ ] Images are appropriately sized
- [ ] Navigation is functional
- [ ] All sections are visible and styled

**Tablet View** (768px width):
- [ ] Layout adapts to medium screens
- [ ] Text remains readable
- [ ] Navigation may collapse or stack
- [ ] Images resize appropriately
- [ ] No horizontal scrolling

**Mobile View** (375px width):
- [ ] Single column layout OR narrow multi-column
- [ ] Text is readable (not too small)
- [ ] Buttons are tappable (min 44px touch target)
- [ ] Images resize or hide appropriately
- [ ] Navigation stacks or becomes mobile menu
- [ ] No content cut off or hidden

**Media Query Check**:
- [ ] At least one `@media` query exists in CSS
- [ ] Media query targets mobile (max-width: 768px or 600px)
- [ ] Styles actually change at breakpoint (not just empty rule)

**Browser DevTools Test**:
- [ ] Students demonstrate responsive toggle
- [ ] Students show testing at different widths
- [ ] Students can explain what changes on mobile

**Common Issues at This Checkpoint**:
| Issue | Quick Fix |
|-------|-----------|
| Forgot to add media queries | Add basic mobile styles: stack layout, full-width elements |
| Media query doesn't work | Check syntax: `@media (max-width: 768px) { }` |
| Text too small on mobile | Increase font-size in media query |
| Buttons too small to tap | Set `min-width: 120px; min-height: 44px;` |
| Horizontal scroll on mobile | Check for fixed widths, use `max-width: 100%` on images |
| Desktop layout on mobile | Need to override flexbox/grid in media query |

**Intervention needed if**:
- [ ] No media queries at all with <30 minutes left
- [ ] Page completely broken on mobile
- [ ] Students don't know how to test responsive

---

## End-of-Class Final Verification

**Time**: 4:45 PM - 5:00 PM (final 15 minutes)

Walk through EVERY pair and verify final submission.

---

### Final Technical Checklist (50% of Grade)

**Pair #**: _____ | **Students**: _________________ & _________________

**Client Brief**: ☐ Restaurant ☐ Gym ☐ Bakery ☐ Salon

---

#### HTML Structure (2 points)

- [ ] 0.5 pts - Semantic HTML elements used (`<header>`, `<section>`, `<footer>`, etc.)
- [ ] 0.5 pts - Properly nested and indented
- [ ] 0.5 pts - All required sections from client brief present
- [ ] 0.5 pts - Valid HTML (no unclosed tags, proper attributes)

**Score**: _____ / 2 points

**Issues found**:
- _________________________________________________________________

---

#### CSS Styling (3 points)

- [ ] 0.5 pts - External stylesheet linked correctly
- [ ] 0.5 pts - Color scheme matches client brief
- [ ] 0.5 pts - Typography is readable and appropriate
- [ ] 0.5 pts - Layout uses flexbox or grid effectively
- [ ] 0.5 pts - Images are properly sized and displayed
- [ ] 0.5 pts - CSS is organized (by section or element type)

**Score**: _____ / 3 points

**Issues found**:
- _________________________________________________________________

---

#### Responsive Design (2 points)

- [ ] 0.5 pts - Media query present and functional
- [ ] 0.5 pts - Mobile layout adapts appropriately (single column or narrow layout)
- [ ] 0.5 pts - Text remains readable on small screens
- [ ] 0.5 pts - No horizontal scrolling or broken layout on mobile

**Score**: _____ / 2 points

**Issues found**:
- _________________________________________________________________

---

#### Git & Deployment (1.5 points)

- [ ] 0.5 pts - Multiple commits throughout the day (minimum 5)
- [ ] 0.5 pts - Commit messages include both partners' names
- [ ] 0.5 pts - Deployed to GitLab Pages and accessible via URL

**Score**: _____ / 1.5 points

**GitLab Repository URL**: _______________________________________________

**GitLab Pages URL**: _______________________________________________

**Issues found**:
- _________________________________________________________________

---

#### Client Brief Requirements (1.5 points)

**Restaurant Landing Page**:
- [ ] 0.5 pts - Hero section with restaurant name and image
- [ ] 0.5 pts - Menu section or featured dishes
- [ ] 0.5 pts - Contact information and hours

**Gym Landing Page**:
- [ ] 0.5 pts - Hero section with motivational tagline
- [ ] 0.5 pts - Services/classes section
- [ ] 0.5 pts - Membership or contact section

**Bakery Landing Page**:
- [ ] 0.5 pts - Hero section with bakery name and products
- [ ] 0.5 pts - Featured items or specialties section
- [ ] 0.5 pts - Location and ordering information

**Salon Landing Page**:
- [ ] 0.5 pts - Hero section with salon name and services
- [ ] 0.5 pts - Services menu section
- [ ] 0.5 pts - Booking or contact section

**Score**: _____ / 1.5 points

**Issues found**:
- _________________________________________________________________

---

### Technical Quality Total: _____ / 10 points (50% of final grade)

---

## Grading Rubric Summary

**Technical Quality (50%)**:
| Category | Points | Earned |
|----------|--------|--------|
| HTML Structure | 2.0 | |
| CSS Styling | 3.0 | |
| Responsive Design | 2.0 | |
| Git & Deployment | 1.5 | |
| Client Brief Requirements | 1.5 | |
| **TOTAL** | **10.0** | |

**Collaboration Quality (50%)** - See Day-18-Pair-Assignments-Template.md:
| Category | Points | Earned |
|----------|--------|--------|
| Equal Participation | 2.0 | |
| Communication | 2.0 | |
| Role Switching | 2.0 | |
| Conflict Resolution | 2.0 | |
| Git Collaboration | 2.0 | |
| **TOTAL** | **10.0** | |

**Final Day 18 Grade**: (Technical + Collaboration) / 2 = _____ / 10

---

## Common Grading Scenarios

### Scenario 1: Perfect Landing Page, Poor Collaboration
- **Technical**: 9/10 (excellent landing page)
- **Collaboration**: 4/10 (one person did all the work)
- **Final Grade**: 6.5/10 (65%) - **This is a D**

**Rationale**: The goal is to learn collaboration. If one person dominated, both failed the collaboration objective.

---

### Scenario 2: Imperfect Landing Page, Excellent Collaboration
- **Technical**: 6/10 (landing page has issues but meets basic requirements)
- **Collaboration**: 9/10 (exemplary teamwork, equal participation, great communication)
- **Final Grade**: 7.5/10 (75%) - **This is a C**

**Rationale**: They learned to work together professionally, which is a critical skill. Technical issues can be improved.

---

### Scenario 3: Good Landing Page, Good Collaboration
- **Technical**: 8/10 (solid landing page meeting all requirements)
- **Collaboration**: 8/10 (both contributed, communicated well, minor issues)
- **Final Grade**: 8/10 (80%) - **This is a B**

**Rationale**: This is the target outcome. Both technical and collaboration skills demonstrated.

---

### Scenario 4: Excellent All Around
- **Technical**: 10/10 (perfect landing page exceeding requirements)
- **Collaboration**: 10/10 (professional, equal, excellent communication)
- **Final Grade**: 10/10 (100%) - **This is an A**

**Rationale**: Rare but achievable. These students are ready for the workplace.

---

## Feedback Template for Pairs

**Pair #**: _____ | **Students**: _________________ & _________________

**Strengths**:
- Technical: _________________________________________________________
- Collaboration: _____________________________________________________

**Areas for Improvement**:
- Technical: _________________________________________________________
- Collaboration: _____________________________________________________

**Specific Recommendations**:
1. _________________________________________________________________
2. _________________________________________________________________
3. _________________________________________________________________

**Grade Breakdown**:
- Technical Quality: _____ / 10
- Collaboration Quality: _____ / 10
- **Final Day 18 Grade: _____ / 10**

**Instructor Comments**:
___________________________________________________________________________
___________________________________________________________________________
___________________________________________________________________________

---

## Quick Reference: Point Deductions

### HTML Issues
- Missing semantic elements: -0.25 pts each
- Improper nesting: -0.25 pts each
- Unclosed tags: -0.5 pts (major error)
- No structure/organization: -0.5 pts

### CSS Issues
- No external stylesheet: -0.5 pts
- Wrong colors from brief: -0.25 pts
- Unreadable text: -0.5 pts
- No layout system (flexbox/grid): -0.5 pts
- Completely disorganized CSS: -0.5 pts

### Responsive Issues
- No media query: -1.0 pt (major omission)
- Media query doesn't work: -0.5 pts
- Broken mobile layout: -0.5 pts
- Horizontal scrolling: -0.25 pts

### Git Issues
- Fewer than 5 commits: -0.25 pts
- No names in commit messages: -0.25 pts
- Not deployed: -0.5 pts (major omission)

### Client Brief Issues
- Missing required section: -0.5 pts each
- Doesn't match brief requirements: -0.25 pts per issue

---

## Instructor Reflection

**Overall class performance on Day 18**:
- **Average Technical Score**: _____ / 10
- **Average Collaboration Score**: _____ / 10
- **Average Final Grade**: _____ / 10

**What went well**:
- _________________________________________________________________
- _________________________________________________________________

**What didn't go well**:
- _________________________________________________________________
- _________________________________________________________________

**Adjustments needed for Day 19-20 pairing**:
- _________________________________________________________________
- _________________________________________________________________

**Students who need extra support**:
- _________________________________________________________________

**Students who excelled** (recognize publicly):
- _________________________________________________________________

---

## Notes Section

**Additional observations about today's assessment**:

___________________________________________________________________________
___________________________________________________________________________
___________________________________________________________________________
___________________________________________________________________________
___________________________________________________________________________

**Technical challenges that multiple pairs faced**:

___________________________________________________________________________
___________________________________________________________________________

**Collaboration patterns observed** (good and bad):

___________________________________________________________________________
___________________________________________________________________________

**Recommendations for future pair programming projects**:

___________________________________________________________________________
___________________________________________________________________________
___________________________________________________________________________
