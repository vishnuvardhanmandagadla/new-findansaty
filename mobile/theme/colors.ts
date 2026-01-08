// FindaStay Color Palette
// Preserving the original warm orange theme

export const colors = {
  // Primary - Warm Orange
  primary: {
    DEFAULT: '#E86A33',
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
    DEFAULT: '#2EB886',
    foreground: '#FFFFFF',
  },

  // Background
  background: '#FBF9F7',
  foreground: '#2C2420',

  // Card
  card: {
    DEFAULT: '#FFFFFF',
    foreground: '#2C2420',
  },

  // Muted
  muted: {
    DEFAULT: '#F5F3F0',
    foreground: '#706560',
  },

  // Border
  border: '#E8E4DF',
  input: '#E8E4DF',
  ring: '#E86A33',

  // Destructive
  destructive: {
    DEFAULT: '#E53935',
    foreground: '#FFFFFF',
  },

  // Secondary
  secondary: {
    DEFAULT: '#F0EDE9',
    foreground: '#3D3530',
  },

  // Gender preference colors
  gender: {
    male: {
      bg: '#DBEAFE',
      text: '#1D4ED8',
      border: '#BFDBFE',
    },
    female: {
      bg: '#FCE7F3',
      text: '#BE185D',
      border: '#FBCFE8',
    },
    any: {
      bg: '#F3E8FF',
      text: '#7C3AED',
      border: '#E9D5FF',
    },
  },

  // Chart colors
  chart: {
    1: '#E86A33',
    2: '#2EB886',
    3: '#F5A647',
    4: '#3B82F6',
    5: '#8B5CF6',
  },
} as const;

// Dark mode colors
export const darkColors = {
  background: '#1A1614',
  foreground: '#F5F2EF',
  card: {
    DEFAULT: '#242018',
    foreground: '#F5F2EF',
  },
  muted: {
    DEFAULT: '#2E2824',
    foreground: '#8A847F',
  },
  border: '#3A3430',
  input: '#3A3430',
} as const;
