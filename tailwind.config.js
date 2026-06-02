/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        kiln: {
          paper: "#f6f0d9",
          ink: "#111111",
          muted: "#6f654e",
          line: "#16120d",
          navy: "#344463",
          teal: "#4b8b7f",
          clay: "#c27550",
          gold: "#d5aa45",
          cream: "#fff8df",
          panel: "#eee5c8"
        }
      },
      boxShadow: {
        sketch: "3px 3px 0 0 #111111",
        insetSketch: "inset 0 0 0 2px #111111"
      },
      fontFamily: {
        display: [
          "Bahnschrift Condensed",
          "Franklin Gothic Condensed",
          "Arial Narrow",
          "Impact",
          "sans-serif"
        ],
        body: [
          "Bahnschrift Condensed",
          "Franklin Gothic Condensed",
          "Arial Narrow",
          "Arial",
          "sans-serif"
        ]
      },
      backgroundImage: {
        paper:
          "radial-gradient(circle at 20% 20%, rgba(199,151,76,0.12) 0 1px, transparent 1px), linear-gradient(135deg, rgba(255,255,255,0.5), rgba(218,196,143,0.24))"
      }
    }
  },
  plugins: []
};
