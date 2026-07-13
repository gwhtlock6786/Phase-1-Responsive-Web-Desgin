# Personal Portfolio Website

## Overview

This project is a multi-page personal portfolio website built using **HTML5**, **CSS3**, and **Flexbox**. The website showcases basic web development skills including page navigation, responsive layouts, form creation, semantic HTML structure, and Flexbox-based card layouts.

The site was developed as part of a web development curriculum project focused on creating professional, organized, and user-friendly websites.

---

## Project Goals

The goals of this project were to:

- Create a professional multi-page website
- Practice semantic HTML structure
- Implement Flexbox navigation across multiple pages
- Build a project showcase page using Flexbox cards
- Create a functional contact form
- Apply consistent styling throughout the website
- Improve code organization and documentation
- Prepare for future portfolio development projects

---

## Features

### Navigation System

- Flexbox-based navigation menu
- Consistent navigation on all pages
- Hover effects for improved user experience
- Easy access between all sections of the website

### Home Page

- Professional welcome section
- Brief personal introduction
- Clean and simple layout

### About Page

- Personal background information
- Overview of learning and development goals
- Semantic page structure

### Projects Page

- Flexbox card layout
- Six project showcase cards
- Project images and descriptions
- Hover animations on project cards
- Responsive wrapping layout

### Contact Page

- Contact form with:
  - Full Name field
  - Email field
  - Phone Number field
  - Subject dropdown
  - Message textarea
- Organized using fieldsets and labels
- Centered professional layout

---

## Technologies Used

### Front-End

- HTML5
- CSS3
- Flexbox

### Development Tools

- Visual Studio Code
- Git
- GitHub
- Google Chrome Developer Tools

---

## Project Structure

```text
portfolio-website/
│
├── index.html
├── about.html
├── contact.html
├── project.html
├── styles.css
│
├── images/
│   ├── sunset.png
│   └── x-wing.png
│
└── README.md
```

---

## Key Concepts Demonstrated

### HTML

- Semantic HTML elements
  - `<header>`
  - `<nav>`
  - `<main>`
  - `<section>`
  - `<footer>`
- Forms and form controls
- Accessibility-friendly structure

### CSS

- External stylesheet organization
- Responsive layouts
- Hover effects
- Consistent visual design
- Professional code documentation

### Flexbox

Navigation:

```css
nav {
  display: flex;
  justify-content: space-evenly;
  align-items: center;
}
```

Projects Layout:

```css
.projects-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
}
```

---

## Responsive Design Features

The website includes:

- Flexible layouts using Flexbox
- Centered content containers
- Wrapping project cards
- Scalable images
- Mobile-friendly page structure

---

## Future Improvements

Potential future enhancements include:

- Mobile navigation menu
- Dark mode support
- JavaScript interactivity
- Form validation
- Project filtering system
- Downloadable resume section
- Social media integration
- Deployment to GitHub Pages

---

## Lessons Learned

Through this project I gained experience with:

- Structuring multi-page websites
- Organizing HTML using semantic elements
- Building layouts with Flexbox
- Creating reusable navigation systems
- Designing project card components
- Writing professional CSS documentation
- Creating project README documentation
- Using Git for version control

---

## Author

**Gershon Whitlock**

Aspiring Full-Stack Web Developer

Built as part of a web development training program focused on modern front-end development and professional portfolio creation.

---

## Date Created

May 2026

---

## License

This project is for educational and portfolio purposes.