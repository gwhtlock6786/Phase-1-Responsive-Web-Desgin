tailwind.config = {
  theme: {
    extend: {
      animation: {
        // Creates a custom animation named "fade-in"
        "fade-in": "fadeIn 1s ease-in",
      },

      keyframes: {
        fadeIn: {
          // Start completely transparent
          "0%": {
            opacity: "0",
          },

          // End fully visible
          "100%": {
            opacity: "1",
          },
        },
      },
    },
  },
};
