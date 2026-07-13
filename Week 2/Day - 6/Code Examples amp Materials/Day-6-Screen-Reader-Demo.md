# Screen Reader Demonstration Script - Day 6

**Instructor Guide for Accessibility Demo**

**Duration**: 10-15 minutes
**Timing**: During "Semantic HTML Deep Dive" section (around 00:30:00-00:45:00)
**Purpose**: Show students WHY semantic HTML and accessibility matter through live demonstration

---

## 🎯 Demo Objectives

By the end of this demonstration, students will:
1. Understand how blind users experience websites
2. Hear the difference between semantic HTML and div soup
3. Feel motivated to write accessible code
4. Recognize that accessibility is about real people, not just compliance

---

## 🛠️ Technical Setup (Before Class)

### Windows: NVDA Screen Reader

**Installation** (if not already installed):
1. Download NVDA from nvaccess.org (free, open-source)
2. Install with default settings
3. Practice starting/stopping before class

**Starting NVDA**:
- Press `Ctrl + Alt + N`
- Or: Start menu → NVDA

**Stopping NVDA**:
- `Insert + Q` (then Enter to confirm)
- Or: NVDA menu → Exit

**Basic Navigation Keys**:
- `Arrow Keys`: Read line by line
- `Ctrl`: Stop reading
- `H`: Jump to next heading
- `R`: Jump to next region (header, nav, main, footer)
- `K`: Jump to next link
- `B`: Jump to next button

---

### Mac: VoiceOver

**Starting VoiceOver**:
- Press `Cmd + F5`
- Or: System Preferences → Accessibility → VoiceOver → Enable

**Stopping VoiceOver**:
- Press `Cmd + F5` again

**Basic Navigation Keys**:
- `VO + A`: Read all (VO = Ctrl + Option)
- `VO + Right/Left Arrow`: Navigate by item
- `VO + Cmd + H`: Jump to next heading
- `Ctrl`: Stop reading

---

### Prepare Two HTML Files

You'll need two versions of the same webpage:

#### File 1: `div-soup.html` (BAD - No Semantic HTML)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Joe's Pizza - Div Soup Version</title>
</head>
<body>
  <div class="header">
    <div class="title">Joe's Pizza Restaurant</div>
    <div class="tagline">Family owned since 1985</div>
  </div>

  <div class="navigation">
    <div class="nav-item"><a href="index.html">Home</a></div>
    <div class="nav-item"><a href="menu.html">Menu</a></div>
    <div class="nav-item"><a href="about.html">About</a></div>
    <div class="nav-item"><a href="contact.html">Contact</a></div>
  </div>

  <div class="content">
    <div class="article">
      <div class="article-title">Our Story</div>
      <div class="article-text">
        Joe's Pizza started in a small Brooklyn kitchen in 1985.
        What began as one man's passion for authentic Italian pizza
        has grown into a beloved community institution.
      </div>
    </div>
  </div>

  <div class="footer">
    <div class="copyright">Copyright 2025 Joe's Pizza</div>
    <div class="address">123 Main Street, Brooklyn, NY</div>
  </div>
</body>
</html>
```

---

#### File 2: `semantic.html` (GOOD - Semantic HTML)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Joe's Pizza - Semantic Version</title>
</head>
<body>
  <header>
    <h1>Joe's Pizza Restaurant</h1>
    <p>Family owned since 1985</p>
  </header>

  <nav aria-label="Main navigation">
    <ul>
      <li><a href="index.html">Home</a></li>
      <li><a href="menu.html">Menu</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
  </nav>

  <main>
    <article>
      <h2>Our Story</h2>
      <p>
        Joe's Pizza started in a small Brooklyn kitchen in 1985.
        What began as one man's passion for authentic Italian pizza
        has grown into a beloved community institution.
      </p>
    </article>
  </main>

  <footer>
    <p>&copy; 2025 Joe's Pizza</p>
    <p>123 Main Street, Brooklyn, NY</p>
  </footer>
</body>
</html>
```

**Save both files** in an easily accessible location (Desktop or Documents folder)

---

## 📝 Demonstration Script

### Part 1: Introduction (2 minutes)

**Instructor Script**:

> "Before we dive into coding semantic HTML, I want to show you WHY this matters. I'm going to turn on a screen reader—software that reads webpages aloud for people who are blind or have low vision.
>
> **1 in 4 adults has some form of disability.** That means 25% of potential website visitors might rely on assistive technology like screen readers.
>
> I'm going to show you TWO versions of the same restaurant website:
> - Version 1: Built with only `<div>` tags (what we call 'div soup')
> - Version 2: Built with semantic HTML5 elements
>
> I want you to **close your eyes** and just LISTEN to the difference. Experience what a blind person experiences."

**Action**:
- Pull up both HTML files in separate browser tabs
- Start with `div-soup.html` (bad version)
- Have screen reader software ready but not started yet

---

### Part 2: Div Soup Demo (3 minutes)

**Instructor Script**:

> "Okay, everyone close your eyes. I'm going to navigate the first version of the website. Just listen."

**Action**:
1. Start screen reader (Ctrl+Alt+N for NVDA, or Cmd+F5 for VoiceOver)
2. Navigate to `div-soup.html` tab
3. Let screen reader read the page from top to bottom

**What Screen Reader Says** (approximate):

```
"Div. Div. Joe's Pizza Restaurant. Div. Family owned since 1985.
Div. Div. Link. Home. Div. Link. Menu. Div. Link. About. Div. Link. Contact.
Div. Div. Our Story. Div. Joe's Pizza started in a small Brooklyn kitchen..."
```

**Instructor Action**:
- Try to jump by headings (`H` key) → Nothing happens (no semantic headings)
- Try to jump by regions (`R` key for NVDA) → Nothing happens (no semantic regions)

**Stop screen reader** (`Insert+Q` for NVDA, `Cmd+F5` for VoiceOver)

---

**Instructor Script**:

> "Open your eyes. That was confusing, right? Just 'Div. Div. Div. Link. Div. Div.'
>
> Imagine trying to find specific information on a website when EVERYTHING sounds like 'div'. You'd have no idea where the navigation is, where the main content starts, or where you are on the page.
>
> A blind person using that website would be **lost and frustrated**. They might just leave and go to a competitor's website instead.
>
> Now let's try the SAME website, but built with semantic HTML."

---

### Part 3: Semantic HTML Demo (3 minutes)

**Instructor Script**:

> "Close your eyes again. Listen to how this version sounds different."

**Action**:
1. Start screen reader again
2. Navigate to `semantic.html` tab
3. Let screen reader read from top to bottom

**What Screen Reader Says** (approximate):

```
"Banner region. Heading level 1: Joe's Pizza Restaurant.
Family owned since 1985.

Navigation region. Main navigation. List with 4 items.
Link: Home. Link: Menu. Link: About. Link: Contact.

Main region. Article. Heading level 2: Our Story.
Joe's Pizza started in a small Brooklyn kitchen in 1985..."
```

**Instructor Action**:
- Press `H` to jump by headings → Successfully jumps to h1, then h2
- Press `R` (NVDA) or use VO commands (Mac) to jump by regions → Successfully jumps to header, nav, main

**Show Screen Reader Shortcuts**:

> "Watch—I can now jump directly to the main content by pressing R for 'region.'
> I can jump to the next heading by pressing H.
> Screen readers let blind users SKIP AROUND quickly when the HTML is semantic."

**Stop screen reader**

---

**Instructor Script**:

> "Open your eyes. HUGE difference, right?
>
> The semantic version announced:
> - 'Banner region' instead of 'div'
> - 'Navigation region' with a list of links
> - 'Main region' for primary content
> - 'Heading level 1' and 'Heading level 2' so users can navigate by headings
>
> Semantic HTML turns a confusing maze of divs into a **clearly organized, navigable website** for people using assistive technology."

---

### Part 4: Real-World Impact (2 minutes)

**Instructor Script**:

> "Let me tell you about a real person this affects.
>
> **[Share this story or a similar one]:**
>
> Meet Sarah. She's a 28-year-old graphic designer who happens to be blind. She uses a screen reader every single day to browse the web, order food, apply for jobs, shop online.
>
> When Sarah lands on a website with div soup, she gets frustrated within seconds. She can't find the navigation menu. She can't jump to the content she wants. She leaves and finds a competitor's website that WORKS for her.
>
> But when Sarah lands on a website with semantic HTML—like the second version we just heard—she can navigate quickly, find what she needs, and complete her tasks independently. She becomes a happy customer.
>
> **You just learned a skill that makes the web usable for Sarah and millions of people like her.**
>
> This isn't theoretical. This isn't 'maybe someday.' This is TODAY. Right now, blind users are trying to access websites, and the developers who write semantic HTML are the ones making that possible."

**Pause for impact** (let that sink in)

---

### Part 5: Legal & Professional Perspective (2 minutes)

**Instructor Script**:

> "Beyond the ethical reasons—which should be enough!—there are two other big reasons to care about accessibility:
>
> **1. Legal Requirement**:
> Many companies MUST comply with accessibility laws like the ADA (Americans with Disabilities Act) or Section 508. If their website isn't accessible, they can be sued. Companies like Domino's Pizza have faced lawsuits for inaccessible websites costing millions of dollars.
>
> **2. Job Requirement**:
> When you apply for developer jobs, employers will check:
> - Do you write semantic HTML?
> - Do you understand accessibility?
> - Can you build websites that work for everyone?
>
> Developers who understand accessibility are RARE and VALUABLE. You're learning a skill that makes you stand out from other junior developers. Accessibility specialists earn $75K-$120K because this skill is in high demand.
>
> So when you're coding today and you think 'Should I use a div or a nav tag?'—remember Sarah. Remember that your code affects real people. Choose the semantic tag. Write meaningful HTML. Make the web better for everyone."

---

### Part 6: Call to Action (1 minute)

**Instructor Script**:

> "Today, as you build your about.html page, I want you to think about accessibility:
> - Use semantic HTML elements: header, nav, main, article, footer
> - Add alt text to EVERY image so Sarah knows what's in the photos
> - Create a proper heading hierarchy so users can jump to sections
> - Use ARIA labels when native HTML isn't enough
>
> You're not just learning HTML today. You're learning to build websites that work for EVERYONE. That's what professional developers do.
>
> Any questions about what we just saw?"

---

## 💬 Anticipated Student Questions

### Q: "Can I just use divs and make them work with ARIA?"

**A**: "Great question! ARIA can help, but native HTML semantics are ALWAYS better. Screen readers understand `<nav>` automatically. If you use `<div role='navigation'>`, you're adding extra code to do what semantic HTML does for free. Plus, ARIA can be misused. Use semantic HTML first, ARIA only when needed."

---

### Q: "Do most websites actually use semantic HTML?"

**A**: "Honestly? No. A LOT of websites still use div soup, which is why we need developers like you who understand accessibility. As older developers retire and new ones enter the field, semantic HTML is becoming standard. You're learning the CURRENT best practice, not the old way."

---

### Q: "What if I forget which semantic element to use?"

**A**: "That's normal! Use the reference guide we gave you. Ask yourself: 'What IS this content?' If it's navigation, use `<nav>`. If it's the main content, use `<main>`. When you're truly unsure, ask chatPCC or your instructor. With practice, it becomes automatic."

---

### Q: "Will screen readers read my website wrong if I make one mistake?"

**A**: "Screen readers are pretty forgiving, but they work best with proper semantic HTML. One mistake won't break everything, but consistently bad HTML makes the experience really difficult for users. That's why we validate—to catch mistakes before they affect real people."

---

## 🎯 Success Indicators

You've successfully demonstrated if students:
- Look engaged during the demo (eyes closed, listening)
- Ask questions about accessibility
- Reference the demo later ("Remember when we heard the screen reader?")
- Voluntarily use semantic HTML (not just because they have to)
- Show empathy for users with disabilities

---

## 🔧 Troubleshooting

### Problem: Screen Reader Not Working

**Solution**:
- Restart the screen reader software
- Check volume (sometimes muted)
- Use backup: Read what the screen reader WOULD say out loud yourself
- Show a pre-recorded video of screen reader demo (have backup video)

---

### Problem: Students Aren't Engaged

**Solution**:
- Stop talking and let screen reader do the work (silence is powerful)
- Ask students to describe what they heard
- Have them try navigating with eyes closed themselves (volunteer)

---

### Problem: Demo Runs Too Long

**Solution**:
- Skip Part 5 (legal/professional) if time is short
- Focus on the demo itself (Parts 2-3)
- Save questions for later

---

### Problem: No Screen Reader Installed

**Backup Plan**:
1. **Describe the experience verbally**:
   > "Imagine hearing 'Div. Div. Div. Link. Div.' for every website you visit. Now imagine hearing 'Header region. Navigation region with 4 links. Main content region.' Huge difference, right?"

2. **Show screenshots with annotations** (prepare ahead):
   - Screenshot of div soup with "Screen reader says: Div. Div. Div."
   - Screenshot of semantic HTML with "Screen reader says: Header region. Navigation region."

3. **Use online demo videos**:
   - Search YouTube for "screen reader semantic HTML demo"
   - Show 2-3 minute clip

---

## 📋 Pre-Demo Checklist

- [ ] Screen reader software installed and tested
- [ ] Both HTML files (`div-soup.html` and `semantic.html`) created and saved
- [ ] Both files opened in browser tabs before class
- [ ] Volume tested (can students hear clearly?)
- [ ] Backup plan ready (video or screenshots)
- [ ] Practiced the demo at least once alone
- [ ] Timing: 10-15 minutes total
- [ ] Story ready (Sarah or similar real-world example)

---

## 🌟 Why This Demo Matters

This demonstration is often the **"aha!" moment** for students. They suddenly understand:
- Semantic HTML isn't academic theory—it affects real people
- Accessibility is about empathy and inclusion
- Their code has power to help or exclude
- Professional development means building for EVERYONE

Students who experience this demo are significantly more likely to:
- Write semantic HTML voluntarily (not just when forced)
- Add alt text without being reminded
- Care about validation errors related to accessibility
- Choose development as a career that makes a positive impact

**Take your time with this demo. It's one of the most important 15 minutes of the entire curriculum.**

---

**Document Version**: 1.0
**Created**: 2025-11-07
**Day**: 6 - Screen Reader Demonstration Script
