# Pair Programming Guide - Your First Time Coding with a Partner

## What is Pair Programming?

**Pair programming** is when two developers work together at one computer to write code. Think of it like cooking with a friend:
- One person is at the stove (typing the code)
- The other person is reading the recipe and watching for mistakes (reviewing the code)
- You switch roles regularly so both people get to do both jobs

### Why Do Companies Use Pair Programming?

Real tech companies use pair programming because:
- **Better code quality**: Two sets of eyes catch more mistakes
- **Faster problem solving**: Two brains working together solve problems quicker
- **Knowledge sharing**: You learn from each other's techniques
- **Fewer bugs**: Issues get caught before they become problems
- **Onboarding**: New developers learn from experienced ones

**Important**: Many employers will ask "Have you done pair programming?" in interviews. Today you can say YES!

---

## The Two Roles

In pair programming, there are always **two roles**. Both are equally important.

### Role 1: The Driver 🚗

**The Driver is the person typing at the keyboard.**

**Responsibilities**:
- Type the code that the Navigator suggests
- Focus on the mechanics (syntax, typing correctly)
- Ask questions if you don't understand what to type
- Speak out loud what you're typing: "I'm creating a div with class 'hero-section'"
- Don't rush ahead - work at a pace your partner can follow

**Think of it like**: Being an Uber driver - you control the car, but your passenger (Navigator) tells you where to go.

**What the Driver does NOT do**:
- ❌ Type without communicating
- ❌ Ignore the Navigator's suggestions
- ❌ Make all the decisions alone
- ❌ Get defensive when Navigator spots mistakes

**What the Driver DOES do**:
- ✅ Communicate constantly: "I'm adding a class here"
- ✅ Listen to Navigator's guidance
- ✅ Ask "Why?" if you don't understand
- ✅ Accept feedback gracefully: "Good catch!"

---

### Role 2: The Navigator 🧭

**The Navigator is the person reviewing the code and thinking ahead.**

**Responsibilities**:
- Think about the bigger picture (overall structure, next steps)
- Watch for typos, syntax errors, and mistakes
- Suggest what code to write next
- Look things up in documentation or reference materials
- Keep track of the project requirements

**Think of it like**: Being a passenger with a map - you're not driving, but you're making sure you get to the right destination.

**What the Navigator does NOT do**:
- ❌ Grab the keyboard from the Driver
- ❌ Criticize harshly: "That's wrong!"
- ❌ Zone out or stop paying attention
- ❌ Get frustrated if Driver types slowly

**What the Navigator DOES do**:
- ✅ Give clear instructions: "Let's add a div with class 'hero'"
- ✅ Suggest helpful: "Should we add a margin-top there?"
- ✅ Point out errors kindly: "I think we need a closing tag"
- ✅ Reference the project brief: "The client wants the logo in the top-left"

---

## How to Switch Roles

You MUST switch roles regularly. Here's how:

### Timer Method (Recommended)

**Set a timer for 25 minutes**:
1. Driver types for 25 minutes while Navigator guides
2. Timer goes off
3. **Switch**: Navigator becomes Driver, Driver becomes Navigator
4. Start new 25-minute timer
5. Repeat

**Why 25 minutes?**
- Long enough to make real progress
- Short enough that both people get equal typing time
- Keeps both people engaged

### Natural Breakpoint Method

Switch roles when you finish a section:
- ✅ Completed the hero section → Switch
- ✅ Finished styling all buttons → Switch
- ✅ Got navigation working → Switch
- ✅ Made the page responsive → Switch

**Don't**:
- ❌ Switch in the middle of a CSS rule
- ❌ Switch while debugging an error
- ❌ Switch when one person is "on a roll"

### Your Day 18 Schedule

**Recommended role switches during your 6-hour project day**:

| Time | Duration | Who's Driving? |
|------|----------|----------------|
| 9:15 AM - 10:00 AM | 45 min | Partner A starts |
| 10:00 AM - 10:45 AM | 45 min | **SWITCH** - Partner B |
| *10:45 AM - 11:00 AM* | *BREAK* | *Take a break together* |
| 11:00 AM - 11:30 AM | 30 min | Partner A |
| 11:30 AM - 12:00 PM | 30 min | **SWITCH** - Partner B |
| 12:00 PM - 12:30 PM | 30 min | Partner A |
| *12:30 PM - 1:30 PM* | *LUNCH* | *Discuss project progress* |
| 1:30 PM - 2:15 PM | 45 min | Partner B |
| 2:15 PM - 3:00 PM | 45 min | **SWITCH** - Partner A |
| *3:00 PM - 3:15 PM* | *BREAK* | *Take a break together* |
| 3:15 PM - 4:00 PM | 45 min | Partner B |
| 4:00 PM - 4:45 PM | 45 min | **SWITCH** - Partner A |

**Result**: Both partners get approximately 3 hours as Driver and 3 hours as Navigator.

---

## Communication Tips for Effective Pairing

### ✅ DO These Things

**1. Talk Out Loud**
- Driver: "I'm creating a section with class 'services'"
- Navigator: "Good, now let's add three divs inside for each service"

**2. Ask Questions**
- "Why are we using flexbox here instead of grid?"
- "Can you explain what this margin-top is doing?"
- "What does the client brief say about the color scheme?"

**3. Give Specific Feedback**
- ✅ "I think we need to close that div tag on line 45"
- ✅ "Let's check the brief - I think the hero image should be 600px tall"
- ✅ "Could we try using 'justify-content: space-between' here?"

**4. Celebrate Wins Together**
- "Nice! That looks exactly like the mockup!"
- "Great catch on that typo!"
- "We're making awesome progress!"

**5. Take Breaks Together**
- Stand up and look at the screen from a distance
- Walk around the room to reset your brains
- Grab water and come back refreshed

---

### ❌ DON'T Do These Things

**1. Don't Type in Silence**
- ❌ Driver types without explaining what they're doing
- ❌ Navigator sits quietly without contributing

**2. Don't Be Vague**
- ❌ "That's wrong" (What's wrong? Where? How to fix it?)
- ❌ "Just make it look better" (Be specific!)
- ❌ "I don't know, whatever" (Contribute!)

**3. Don't Grab Control**
- ❌ Navigator reaches over and starts typing
- ❌ Driver ignores all Navigator suggestions

**4. Don't Get Personal**
- ❌ "You're typing too slow"
- ❌ "That's a stupid idea"
- ❌ "I could do this faster alone"

**5. Don't Work Separately**
- ❌ One person codes while the other checks their phone
- ❌ Navigator works on a different project
- ❌ Taking turns instead of collaborating

---

## Dealing with Conflicts

**Disagreement is normal!** Two smart people will have different ideas. Here's how to handle it:

### The "Try Both Approaches" Method

**When you disagree on HOW to do something**:

1. **Acknowledge both ideas**: "Okay, I want to use Grid, you want to use Flexbox"
2. **Try one approach first**: "Let's try Flexbox for 10 minutes"
3. **Evaluate together**: "Does this work? Do we like it?"
4. **Try the other if needed**: "Let's save this, then try Grid and compare"
5. **Choose the best solution**: "Grid makes this easier - let's go with that"

**Example**:
```
Driver: "I think we should use a single column layout on mobile"
Navigator: "What if we keep two columns but make them narrower?"

Solution: Try both! Comment out one approach, implement the other, then compare.
The best code wins, not the loudest voice.
```

### When You're Getting Frustrated

**If you're the frustrated person**:
1. Take a deep breath
2. Say: "I need a 5-minute break to clear my head"
3. Walk away from the computer
4. Come back ready to collaborate

**If your partner is frustrated**:
1. Suggest a break: "Want to grab some water?"
2. Ask what's wrong: "Are you stuck on something?"
3. Offer to switch roles early: "Want to drive for a bit?"

### When to Call the Instructor

**Call your instructor over when**:
- You've been stuck on the same bug for 15+ minutes
- You can't agree on a fundamental approach
- One person is dominating and won't share
- You're not communicating well and need mediation
- You genuinely don't know what to do next

**Don't suffer in silence!** Instructors are here to help pairs work together.

---

## Git Workflow for Pairs

You're working on ONE project together, but BOTH of you should commit to Git.

### Setup (Your instructor will help)

Both partners work on the same repository:
1. One person creates the repo on GitLab
2. They add the other person as a collaborator
3. Both people clone the same repo

### Committing as a Pair

**When Driver makes a commit**:
```bash
git add .
git commit -m "Add hero section (Driver: Alex, Navigator: Jordan)"
git push
```

**When you switch roles and Navigator becomes Driver**:
```bash
git pull  # Get the latest changes first!
# ... make changes ...
git add .
git commit -m "Add services section (Driver: Jordan, Navigator: Alex)"
git push
```

**Why include both names?**
- Shows collaboration in your Git history
- Proves both people contributed
- Looks professional (companies do this)

### Commit Regularly

**Good practice**: Commit every time you complete a section:
- ✅ "Add hero section with background image"
- ✅ "Create navigation bar with logo and links"
- ✅ "Style services cards with hover effects"
- ✅ "Make page responsive for mobile devices"

**Commit at least**:
- After each major section
- Before switching roles
- Before taking a break
- Before lunch

---

## Assessment Note

**You are being graded on TWO things today**:

### 1. Your Landing Page (50% of grade)
- Does it match the client brief?
- Is the HTML semantic and clean?
- Is the CSS organized and effective?
- Does it work responsively?
- Is it deployed to GitLab Pages?

### 2. Your Collaboration (50% of grade)
- Did both people participate equally?
- Did you switch roles regularly?
- Did you communicate effectively?
- Did you solve conflicts professionally?
- Do Git commits show both names?

**Your instructor is watching**:
- Communication patterns (Are you talking?)
- Role switching (Are you sharing the keyboard?)
- Problem-solving approach (Are you working together?)
- Professional behavior (Are you respectful?)

**This means**: A perfect landing page with poor collaboration = Lower grade than a good landing page with excellent collaboration.

---

## Quick Reference Card

### Driver Checklist
- [ ] Type what Navigator suggests
- [ ] Speak out loud what you're typing
- [ ] Ask questions if confused
- [ ] Accept feedback gracefully
- [ ] Switch roles every 25 minutes

### Navigator Checklist
- [ ] Think about the big picture
- [ ] Watch for errors and typos
- [ ] Suggest what to code next
- [ ] Reference the project brief
- [ ] Give specific, kind feedback

### Communication Checklist
- [ ] Talk constantly about what you're doing
- [ ] Ask "Why?" when you don't understand
- [ ] Celebrate wins together
- [ ] Take breaks together
- [ ] Call instructor if stuck 15+ minutes

### Git Checklist
- [ ] Commit after each major section
- [ ] Include both names in commit message
- [ ] Pull before starting to type
- [ ] Push after committing
- [ ] Commit before switching roles

---

## Your First Pair Programming Experience

**Remember**:
- This is **everyone's** first time pair programming in this class
- It will feel awkward at first - that's normal!
- You'll get better at it throughout the week
- Professional developers do this every day
- You're building a skill that employers value

**By the end of today, you'll be able to say**:
- ✅ "I have experience with pair programming"
- ✅ "I know how to collaborate on code with a partner"
- ✅ "I can communicate technical ideas clearly"
- ✅ "I've worked through disagreements professionally"

**These are job skills!** You're not just building a landing page - you're becoming a professional developer.

---

## Need Help?

**If you're unsure about**:
- Which role you should be in → Check the switch schedule
- What to do next → Look at the client brief together
- How to fix a bug → Call your instructor
- Whether you're collaborating well → Ask your instructor to observe

**Remember**: The goal is to learn to work together, not to finish perfectly. Communication matters more than perfection.

Good luck, and enjoy your first pair programming experience! 🚀
