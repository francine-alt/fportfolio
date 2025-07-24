/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    screens: {
      sm: "350px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    colors: {
      /* brown: "#53423e",
      lightBrown: "#645550",
      darkBrown: "#2d2421",
      black: "#1e1917",
      white: "#f1e1d9",
      cyan: "#5fcfdd",
      lightCyan: "#88e5f0",
      darkCyan: "#009fb3",
      orange: "#f0a94f",
      lightOrange: "#fac27b",
      darkOrange: "#d28422",
      grey: "#626965",
      lightGrey: "#8a938e",
      darkGrey: "#3f4441",
       */
      white: "#FFFDF6",
        black: "#1e1917",
        grey: "#393E46",
        lightGrey: "#7F8CAA",
        darkGrey: "#222831",
        red: "#8A0000",
        lightRed: "#BF3131",
        darkRed: "#630606",
        pink: "#FF4E88",
        lightPink:"#FFCFCF",
        darkPink: "#CF0F47",
        yellow: "#FCEF91",
        lightYellow: "#FDFFB8",
        green: "#437057",
        pastel: "#F9F5F6"


    },
    extend: {
      boxShadow: {
        redShadow: '0px 0px 20px 0px rgba(138, 0, 0, 1)',
        redMediumShadow: '10px 10px 20px 15px rgba(175, 62, 62, 1)',
        pinkMediumShadow: '10px 10px 20px 15px rgba(255, 78, 136, 1)',
        pinkBigShadow: "10px 10px 10000px 500px rgba(255, 78, 136, 0.3)",
        pinkMediumShadow: "10px 10px 2000px 150px rgba(255, 78, 136, 0.5)",
      },
    },
    fontFamily: {
      body: ["Libre Bodoni"],
      special: ['"Roboto Flex"'],
    },
  },
  plugins: [],
};