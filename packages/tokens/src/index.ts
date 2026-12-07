/**
 * treatwish. brand tokens. Single source of truth for web (Tailwind) and app (Expo theme).
 * Brand colours and typefaces are fixed by the brand guidelines: do not change without approval.
 */
export const brand = {
  plum: "#5B0D57",
  cream: "#FCF6EC",
  peach: "#F7C6B8",
  gold: "#D4AF6A",
  charcoal: "#2B2B2B",
} as const;

/** Semantic colours for light and dark appearance. */
export const theme = {
  light: {
    bg: brand.cream,
    ink: brand.charcoal,
    muted: "#5E5559",
    accent: brand.plum,
    soft: "#F9E1D8",
    panel: "#FFFFFF",
    line: "#EADFCF",
    button: brand.plum,
    buttonInk: brand.cream,
    error: "#A3123A",
  },
  dark: {
    bg: "#1C0A1B",
    ink: brand.cream,
    muted: "#D8C8CE",
    accent: brand.peach,
    soft: "#2B1029",
    panel: "#26102A",
    line: "#3E2140",
    button: brand.peach,
    buttonInk: "#3A0837",
    error: "#FFB4C2",
  },
} as const;

export const fonts = {
  serif: "Playfair Display",
  sans: "Montserrat",
} as const;

export const radius = { sm: 14, md: 18, lg: 26, pill: 999 } as const;

export const slogan = "Everyday benefits. Extraordinary rewards.";
