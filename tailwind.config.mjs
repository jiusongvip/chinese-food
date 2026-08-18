/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "#F4F5EF",
          alt: "#E7EBE3",
          deep: "#DFE5DA",
        },
        ink: {
          DEFAULT: "#14201B",
          muted: "#5B665F",
          soft: "#7B867F",
        },
        forest: {
          DEFAULT: "#17352D",
          deep: "#0E241F",
          light: "#3D5A50",
        },
        accent: {
          DEFAULT: "#C6472E",
          dark: "#8F2E1D",
          light: "#F4D7CC",
        },
        line: {
          DEFAULT: "#D6DCD2",
          strong: "#B9C2B4",
        },
      },
      fontFamily: {
        display: ["Outfit Variable", "system-ui", "sans-serif"],
        sans: ["Source Sans 3 Variable", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 60px rgba(20, 32, 27, 0.10)",
        lift: "0 24px 70px rgba(20, 32, 27, 0.14)",
      },
    },
  },
  plugins: [],
};
