export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./index.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#4A90E2', // A shade of blue
          DEFAULT: '#4A90E2', // Default color
          dark: '#3A70B2', // Darker shade for contrast
          '100': '#A0C4F0', // Lighter shade for backgrounds
          '800': '#2A5080', // Darker shade for text
        },
        secondary: {
          light: '#50E3C2', // A shade of teal/green
          DEFAULT: '#50E3C2',
          dark: '#3FB39A',
          '100': '#A0F0E0',
          '800': '#208070',
        },
        accent: {
          light: '#F5A623', // A shade of orange
          DEFAULT: '#F5A623',
          dark: '#D98C1F',
          '100': '#FAD0A0',
          '800': '#A05C10',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Example font, assuming Inter is available or can be added
      },
    },
  },
  plugins: [],
}
