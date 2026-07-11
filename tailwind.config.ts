import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0b0b10",
        ink2: "#131319",
        surface: "#16161f",
        surface2: "#1d1d28",
        paper: "#f5f3ef",
        hot: "#ff3d7f",
        violet: "#7b5cff",
        amber: "#ffb020",
      },
      fontFamily: {
        display: ["\"Bebas Neue\"", "sans-serif"],
        body: ["\"Space Grotesk\"", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1180px",
      },
    },
  },
  plugins: [],
};
export default config;
