/* ==========================================
   SUMMIT FITNESS GYM
   Landing Page JavaScript
========================================== */

/*
    Dynamic Footer Year

    Instead of manually updating:
    © 2026 Summit Fitness Gym

    JavaScript automatically uses
    the current year.
*/

const footerText = document.querySelector("footer p");

const currentYear = new Date().getFullYear();

footerText.textContent = `© ${currentYear} Summit Fitness Gym`;

/*
    Scroll Reveal Animation

    Adds a fade-in effect when
    sections enter the viewport.
*/

const sections = document.querySelectorAll("section");

const revealSection = () => {
  sections.forEach((section) => {
    const sectionPosition = section.getBoundingClientRect().top;

    const screenPosition = window.innerHeight * 0.85;

    if (sectionPosition < screenPosition) {
      section.style.opacity = "1";

      section.style.transform = "translateY(0)";
    }
  });
};

/*
    Initial section styling

    Sections start hidden,
    then appear while scrolling.
*/

sections.forEach((section) => {
  section.style.opacity = "0";

  section.style.transform = "translateY(40px)";

  section.style.transition = "all .8s ease";
});

window.addEventListener("scroll", revealSection);

// Run once when page loads

revealSection();

/*
    Button Interaction

    Gives users feedback
    when clicking CTA buttons.
*/

const buttons = document.querySelectorAll(".btn");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    console.log("Summit Fitness CTA clicked!");
  });
});

/*
    Membership Buttons

    Future expansion:

    These could later connect to:

    - Stripe payments
    - Membership signup forms
    - Backend API
*/

const membershipButtons = document.querySelectorAll(".price-card button");

membershipButtons.forEach((button) => {
  button.addEventListener("click", () => {
    alert(
      "Thanks for choosing Summit Fitness! A membership specialist will contact you soon.",
    );
  });
});
