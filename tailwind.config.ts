import type { Config } from "tailwindcss";
const withMT = require("@material-tailwind/react/utils/withMT");

const config: Config = withMT({
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
    colors: {
      primary: "#0B1C2D",      // main background
        primaryDeep: "#071624",  // darker gradient
        
        muted: "#A8B3CF",
      navy: '#0B1C2D',
      navyDeep: '#071624',
      accent: '#1FB6FF',
      accentSoft: '#2DD4BF',
      textMuted: '#A8B3CF',
    },
    }
  },
  plugins: [],
});

export default config;
