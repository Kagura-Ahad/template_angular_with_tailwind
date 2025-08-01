/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      // Custom colors to test theme extension
      colors: {
        'custom-blue': '#1e40af',
        'custom-purple': '#7c3aed',
        // Design system tokens (like shadcn/ui)
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      // Custom spacing
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      // Custom font family
      fontFamily: {
        'custom': ['Inter', 'sans-serif'],
      },
      // Custom border radius for design system
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [
    // Test plugin registration - install these first:
    // npm install -D @tailwindcss/forms @tailwindcss/typography
    // Uncomment these lines after installing:
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    
    // Custom plugin test
    function({ addUtilities, theme }) {
      const newUtilities = {
        '.test-plugin-class': {
          'background-color': theme('colors.custom-blue'),
          'padding': theme('spacing.4'),
          'border-radius': theme('borderRadius.lg'),
          'color': 'white',
          'font-weight': '600',
        },
      }
      addUtilities(newUtilities)
    },
  ],
}