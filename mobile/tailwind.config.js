/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Primary colors - Warm orange theme
        primary: {
          DEFAULT: '#E86A33', // hsl(16, 85%, 55%)
          foreground: '#FFFFFF',
          50: '#FEF3ED',
          100: '#FCE4D6',
          200: '#F9C9AD',
          300: '#F5A67A',
          400: '#EF8247',
          500: '#E86A33',
          600: '#D04D1A',
          700: '#AD3D17',
          800: '#8A3318',
          900: '#712D18',
        },
        // Accent - Teal
        accent: {
          DEFAULT: '#2EB886', // hsl(160, 60%, 45%)
          foreground: '#FFFFFF',
        },
        // Background colors
        background: '#FBF9F7', // hsl(30, 30%, 98%)
        foreground: '#2C2420', // hsl(20, 20%, 15%)

        // Card colors
        card: {
          DEFAULT: '#FFFFFF',
          foreground: '#2C2420',
        },

        // Muted colors
        muted: {
          DEFAULT: '#F5F3F0', // hsl(30, 20%, 94%)
          foreground: '#706560', // hsl(20, 10%, 45%)
        },

        // Border
        border: '#E8E4DF', // hsl(30, 15%, 88%)
        input: '#E8E4DF',
        ring: '#E86A33',

        // Destructive
        destructive: {
          DEFAULT: '#E53935', // hsl(0, 72%, 51%)
          foreground: '#FFFFFF',
        },

        // Secondary
        secondary: {
          DEFAULT: '#F0EDE9', // hsl(30, 25%, 94%)
          foreground: '#3D3530', // hsl(20, 20%, 25%)
        },

        // Dark mode colors
        dark: {
          background: '#1A1614', // hsl(20, 15%, 8%)
          foreground: '#F5F2EF', // hsl(30, 20%, 95%)
          card: '#242018', // hsl(20, 12%, 12%)
          muted: '#2E2824', // hsl(20, 10%, 18%)
          border: '#3A3430', // hsl(20, 10%, 18%)
        },
      },
      fontFamily: {
        sans: ['PlusJakartaSans', 'system-ui', 'sans-serif'],
        serif: ['PlayfairDisplay', 'Georgia', 'serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
    },
  },
  plugins: [],
};
