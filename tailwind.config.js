/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["IBM Plex Sans", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      colors: {
        // NB : ne pas nommer cette couleur "base" — `text-base` entrerait en
        // conflit avec l'utilitaire de taille de police de Tailwind.
        night: "#0a0d13",
        panel: "#0e131c",
        ink: "#e9edf4",
        bright: "#e8ebf1",
        body: "#a8b1c1",
        muted: "#8b95a7",
        // Accent unique, réservé au sens : sens d'un flux, service en production.
        signal: "#d9a441",
        // Sémantique : uniquement pour une erreur, calée sur la rampe.
        danger: "#e5484d",
      },
      borderColor: {
        // Un seul filet pour toute la page, et une variante pour les contrôles.
        hairline: "rgba(233, 237, 244, 0.08)",
        control: "rgba(233, 237, 244, 0.12)",
      },
      borderRadius: {
        // Échelle unique : étiquette, contrôle, carte, panneau.
        tag: "6px",
        control: "10px",
        card: "14px",
        panel: "18px",
      },
      transitionTimingFunction: {
        // Une seule courbe pour toute la page.
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
