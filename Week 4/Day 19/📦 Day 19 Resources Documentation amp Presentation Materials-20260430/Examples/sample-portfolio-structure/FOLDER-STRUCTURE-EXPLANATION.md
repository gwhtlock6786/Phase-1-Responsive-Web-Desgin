# Portfolio Folder Structure Explanation

This document explains the organization of this portfolio project and why each file/folder exists.

## Directory Overview

```
portfolio/
├── index.html              # Homepage
├── about.html              # About page
├── projects.html           # Projects page
├── contact.html            # Contact page
├── style.css               # Custom CSS
├── assets/                 # Media files
│   ├── images/            # Images
│   └── fonts/             # Custom fonts
├── .gitignore             # Git ignore rules
├── LICENSE                # MIT License
├── README.md              # Project documentation
└── FOLDER-STRUCTURE-EXPLANATION.md  # This file
```

## File Purposes

### HTML Files (Root Level)

**Why in root?**
Simple websites keep HTML pages in the root directory for easy access. URLs are cleaner: `yoursite.com/about.html` instead of `yoursite.com/pages/about.html`.

**index.html**
- Homepage, entry point of website
- First page visitors see
- Must be named "index.html" for web servers

**about.html**
- Personal bio and story
- Skills and background
- Career goals

**projects.html**
- Portfolio project showcase
- Detailed project descriptions
- Links to live sites and GitHub repos

**contact.html**
- Contact form
- Contact information
- Social media links

### CSS Files

**style.css**
- Custom CSS overrides and additions
- Mostly using Tailwind, but custom styles for:
  - Animations
  - Focus states (accessibility)
  - Print styles
  - Reduced motion support

**Why not more CSS files?**
For a small portfolio, one CSS file is sufficient. As projects grow, you might split into:
- `layout.css` - Structure and positioning
- `components.css` - Reusable components
- `utilities.css` - Helper classes

### Assets Folder

**Why a separate assets folder?**
Keeps media files organized and separate from code. Makes project structure cleaner and easier to maintain.

**assets/images/**
- Project screenshots
- Profile photos
- Banner images
- Icons

**Naming Convention:**
- `project-name.png` - Project thumbnails
- `screenshot-page.png` - Page screenshots
- `profile-photo.jpg` - Personal photos
- Lowercase with hyphens for web compatibility

**Image Optimization Tips:**
- Compress before uploading (use Squoosh, TinyPNG)
- Use appropriate formats (WebP for photos, PNG for graphics, SVG for icons)
- Keep file sizes under 200KB per image
- Use descriptive alt text for accessibility

**assets/fonts/**
- Self-hosted web fonts (WOFF2 format)
- Only include fonts actually used
- Use font-display: swap for performance

**Why self-host fonts?**
- Faster loading (no external requests)
- Privacy (no tracking from Google Fonts)
- Works offline
- GDPR compliant

### Configuration Files

**.gitignore**
- Tells Git which files to ignore
- Prevents committing:
  - System files (.DS_Store)
  - Editor files (.vscode)
  - Temporary files
  - Sensitive data (.env)

**Why important?**
Keeps Git history clean, prevents accidentally committing sensitive data, reduces repository size.

**LICENSE**
- Specifies how others can use your code
- MIT License = most permissive
- Allows others to learn from your code
- Provides legal protection

**Why include?**
Makes it clear your code is open source, protects you legally, allows others to learn from your work.

**README.md**
- Project documentation
- First thing people see on GitHub
- Explains what, why, how
- Showcases your communication skills

**Why detailed README?**
Employers often read README before code. Shows you can:
- Explain technical concepts
- Document your work
- Think about user experience
- Communicate professionally

## What's NOT Here (Yet)

These folders/files would be added as project grows:

### JavaScript (Week 5+)
```
js/
├── main.js          # Main JavaScript file
├── navigation.js    # Mobile menu logic
└── form.js          # Form validation
```

### Future Additions
```
docs/               # Additional documentation
tests/              # Testing files (later in program)
components/         # Reusable HTML components
data/               # JSON data files
```

## Organization Best Practices

### Do's:
✓ Keep related files together
✓ Use descriptive folder names
✓ Follow consistent naming conventions
✓ Separate code from media
✓ Include documentation

### Don'ts:
✗ Mix file types randomly
✗ Use spaces in file names (use hyphens)
✗ Nest folders too deeply
✗ Leave files unnamed or poorly named
✗ Skip documentation

## Scaling This Structure

As you add features, organize by:

**Small Project (1-5 pages):**
```
root/
├── pages (HTML)
├── style.css
└── assets/
```

**Medium Project (5-20 pages):**
```
root/
├── pages/
├── css/
├── js/
└── assets/
```

**Large Project (20+ pages):**
```
root/
├── src/
│   ├── pages/
│   ├── components/
│   ├── styles/
│   └── scripts/
├── dist/ (built files)
└── assets/
```

## Questions to Ask Yourself

Before adding a new file/folder:

1. **Is this code or media?** → Code in root, media in assets
2. **Is this temporary?** → Add to .gitignore
3. **Is this reusable?** → Consider components folder
4. **Is this documentation?** → Create docs folder
5. **Does it belong with existing files?** → Group logically

## Learning Resources

**File Organization:**
- MDN: [Project Structure](https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/Dealing_with_files)
- CSS-Tricks: [File Structure](https://css-tricks.com/how-do-you-structure-javascript-the-module-pattern-edition/)

**Git Best Practices:**
- GitHub: [.gitignore templates](https://github.com/github/gitignore)
- Atlassian: [.gitignore tutorial](https://www.atlassian.com/git/tutorials/saving-changes/gitignore)

**README Writing:**
- GitHub: [About READMEs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)
- Make a README: [Guide](https://www.makeareadme.com/)

## Summary

Good file organization:
- Makes code easier to find
- Helps collaborators understand project
- Shows professionalism
- Prepares project for growth
- Demonstrates understanding of web development standards

This structure is simple but scalable. As you learn more (JavaScript, build tools, frameworks), you'll adapt this structure to fit new needs. The principles stay the same: organize logically, name clearly, document thoroughly.

---

**Need help organizing your portfolio?**
- Look at this structure as a starting point
- Adapt to your specific needs
- Keep it simple at first
- Add complexity only when needed

Happy coding! 🚀
