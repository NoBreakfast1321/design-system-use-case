const {
  isolateInsideOfContainer,
  scopedPreflightStyles,
} = require("tailwindcss-scoped-preflight");

/** @type {import('tailwindcss').Config} */
export default {
  content: ["app/**/*.{js,jsx,ts,tsx,erb}"],
  theme: {
    extend: {},
  },
  plugins: [
    scopedPreflightStyles({
      isolationStrategy: isolateInsideOfContainer(".catalyst-app"),
    }),
  ],
};
