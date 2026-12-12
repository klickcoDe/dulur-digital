/** @type {import('tailwindcss').Config} */
// Netral (kertas/tinta) + aksen warna vivid untuk membuat site hidup.
export default {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        sogan: {
          navy: "#1A2D49",
          dark: "#26241F",
          slate: "#6B675C",
          gold: "#2F5D42",
          copper: "#254A33",
          terracotta: "#A13D2D",
          cream: "#F6F4EF",
          parchment: "#EFECE3"
        },
        brand: {
          amber: "#D9B767",
          orange: "#F97316",
          teal: "#0D9488",
          indigo: "#4F46E5",
          rose: "#E11D48",
          emerald: "#10B981",
          violet: "#8B5CF6"
        }
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Fraunces", "serif"],
        serif: ["Fraunces", "serif"],
        mono: ["ui-monospace", "SFMono-Regular", "monospace"]
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" }
        }
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite"
      }
    }
  }
}