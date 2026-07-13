// ======================================================
// Tailwind Configuration
//
// This file customizes Tailwind without cluttering
// our HTML document.
//
// Separation of Concerns:
// HTML -> Structure
// CSS (Tailwind) -> Styling
// JavaScript -> Behavior & Configuration
// ======================================================

tailwind.config = {
  theme: {
    extend: {
      // Custom animations
      animation: {
        "fade-in": "fadeIn 1s ease-in",
      },

      // Custom keyframes
      keyframes: {
        fadeIn: {
          "0%": {
            opacity: "0",
          },
          "100%": {
            opacity: "1",
          },
        },
      },
    },
  },
};
