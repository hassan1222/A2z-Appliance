/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./layout/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "var(--primary-color)",
        "bg-primary": "var(--bg-primary)",
      },
      clipPath: {
        diagonal: "polygon(0 50%, 100% 50%, 100% 100%, 0% 100%)",
        diagonal2: "polygon(0 0, 0% 100%, 100% 100%)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
