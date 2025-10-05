/** @type {import('tailwindcss').Config} */
const { fontFamily } = require("tailwindcss/defaultTheme")

module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["Poppins", ...fontFamily.sans],
      },
      colors: {
        border: "#E5E7EB",
        input: "#E5E7EB",
        ring: "#A9BCA4",
        background: "#FFFFFF",
        foreground: "#1C1C1C",

        primary: {
          DEFAULT: "#4E9E51", 
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#A9BCA4",
          foreground: "#1C1C1C",
        },
        destructive: {
          DEFAULT: "#EF4444",
          foreground: "#FFFFFF",
        },
        muted: {
          DEFAULT: "#F6F5F3",
          foreground: "#6B7280",
        },
        accent: {
          DEFAULT: "#F5A623",
          foreground: "#1C1C1C",
        },
        popover: {
          DEFAULT: "#FFFFFF",
          foreground: "#1C1C1C",
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#1C1C1C",
        },

        dark: {
          background: "#0E0E0E",      
          surface: "#1A1A1A",        
          border: "#2E2E2E",         
          primary: "#5AC46D",          
          primaryMuted: "#A9BCA4",    
          accent: "#F5A623",           
          text: "#F5F5F5",            
          textMuted: "#BFBFBF",        
          error: "#E57373",           
        },
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      boxShadow: {
        glow: "0 0 10px rgba(90, 196, 109, 0.25)", 
        soft: "0 1px 3px rgba(0, 0, 0, 0.25)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
