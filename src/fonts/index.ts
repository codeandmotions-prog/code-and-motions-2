import localFont from "next/font/local";

export const manrope = localFont({
  src: [
    {
      path: "./manrope/Manrope-ExtraLight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "./manrope/Manrope-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./manrope/Manrope-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./manrope/Manrope-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./manrope/Manrope-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./manrope/Manrope-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./manrope/Manrope-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
});

// AI Workspace page only (/ai-workspace). Space Grotesk for headings, JetBrains Mono for
// small labels, both self-hosted (SIL OFL 1.1, licence files sit beside the fonts).
// Loaded through the /ai-workspace layout, so no other page downloads them.
export const spaceGrotesk = localFont({
  src: [
    { path: "./space-grotesk/SpaceGrotesk-500.woff2", weight: "500", style: "normal" },
    { path: "./space-grotesk/SpaceGrotesk-600.woff2", weight: "600", style: "normal" },
    { path: "./space-grotesk/SpaceGrotesk-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const jetbrainsMono = localFont({
  src: [
    { path: "./jetbrains-mono/JetBrainsMono-500.woff2", weight: "500", style: "normal" },
    { path: "./jetbrains-mono/JetBrainsMono-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-jetbrains-mono",
  display: "swap",
});
