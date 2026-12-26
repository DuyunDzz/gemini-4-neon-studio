import { Easing } from "remotion";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

const spaceGrotesk = loadSpaceGrotesk("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const plusJakartaSans = loadPlusJakartaSans("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const jetBrainsMono = loadJetBrainsMono("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const theme = {
  colors: {
    bg: "#05060A",
    bgElevated: "#0B0F19",
    surface: "rgba(255, 255, 255, 0.035)",
    surfaceStrong: "rgba(255, 255, 255, 0.065)",
    border: "rgba(255, 255, 255, 0.10)",
    borderHighlight: "rgba(255, 255, 255, 0.20)",
    hero: "#00E5FF",
    heroSoft: "rgba(0, 229, 255, 0.16)",
    heroGlow: "rgba(0, 229, 255, 0.42)",
    indigo: "#4F46E5",
    violet: "#818CF8",
    emerald: "#34D399",
    text: "#F8FAFC",
    textSecondary: "#CBD5E1",
    textMuted: "#64748B",
    competitorBar: "rgba(148, 163, 184, 0.28)",
    competitorBarAlt: "rgba(148, 163, 184, 0.18)",
  },
  fonts: {
    display: spaceGrotesk.fontFamily,
    body: plusJakartaSans.fontFamily,
    mono: jetBrainsMono.fontFamily,
  },
  ease: {
    outExpo: Easing.bezier(0.16, 1, 0.3, 1),
    outQuart: Easing.bezier(0.25, 1, 0.5, 1),
    inOutQuint: Easing.bezier(0.83, 0, 0.17, 1),
    inCubic: Easing.bezier(0.7, 0, 0.84, 0),
  },
  spring: {
    snappy: { damping: 18, stiffness: 210, mass: 0.7 },
    smooth: { damping: 24, stiffness: 110, mass: 1.0 },
    cinematic: { damping: 28, stiffness: 85, mass: 1.15 },
    bouncy: { damping: 13, stiffness: 190, mass: 0.75 },
  },
  layout: {
    width: 1920,
    height: 1080,
    padX: 120,
    padY: 84,
  },
} as const;
