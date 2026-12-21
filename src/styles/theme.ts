import type { CSSProperties } from "react";
import { loadFont } from "@remotion/google-fonts/Cairo";

const { fontFamily: cairoFontFamily } = loadFont("normal", {
  weights: ["400", "600", "700", "800", "900"],
  subsets: ["arabic", "latin"],
});

export const FONT_FAMILY = `${cairoFontFamily}, "Noto Sans Arabic", sans-serif`;

export const COLORS = {
  // Deep emerald palette
  emeraldDarkest: "#022C22",
  emeraldDark: "#064E3B",
  emeraldPrimary: "#047857",
  emeraldMid: "#059669",
  emeraldBright: "#10B981",
  emeraldSoft: "#A7F3D0",
  emeraldTint: "#ECFDF5",

  // Warm gold accents
  goldDark: "#B45309",
  goldPrimary: "#D97706",
  goldBright: "#F59E0B",
  goldLight: "#FBBF24",
  goldPale: "#FEF3C7",

  // Clean surfaces & text
  white: "#FFFFFF",
  offWhite: "#F8FAFC",
  inkDark: "#0F172A",
  inkMuted: "#334155",

  // Subtle Algerian emblem accent
  algeriaRed: "#DC2626",

  // Glassmorphism borders & shadows
  glassBg: "rgba(255, 255, 255, 0.96)",
  glassDarkBg: "rgba(6, 78, 59, 0.58)",
  goldBorder: "rgba(251, 191, 36, 0.45)",
  whiteBorder: "rgba(255, 255, 255, 0.22)",
} as const;

export const LAYOUT = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: 900,
  safePaddingX: 72,
  safePaddingTop: 140,
  safePaddingBottom: 150,
} as const;

export const SCENE_TIMING = {
  scene1: { from: 0, duration: 150 },
  scene2: { from: 150, duration: 180 },
  scene3: { from: 330, duration: 240 },
  scene4: { from: 570, duration: 180 },
  scene5: { from: 750, duration: 150 },
} as const;

export const rtlBaseStyle: CSSProperties = {
  direction: "rtl",
  fontFamily: FONT_FAMILY,
  textAlign: "center",
  boxSizing: "border-box",
  unicodeBidi: "plaintext",
};

export const sceneContainerStyle: CSSProperties = {
  ...rtlBaseStyle,
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  paddingLeft: LAYOUT.safePaddingX,
  paddingRight: LAYOUT.safePaddingX,
  paddingTop: LAYOUT.safePaddingTop,
  paddingBottom: LAYOUT.safePaddingBottom,
};
