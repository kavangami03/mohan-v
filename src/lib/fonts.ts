import { Rozha_One, Tiro_Devanagari_Hindi } from "next/font/google";

/** Both families carry Latin and Devanagari, so English and Hindi look like one system. */
export const fontSans = Tiro_Devanagari_Hindi({
  subsets: ["latin", "devanagari"],
  weight: "400",
  variable: "--font-sans-src",
  display: "swap",
});
export const fontDisplay = Rozha_One({
  subsets: ["latin", "devanagari"],
  weight: "400",
  variable: "--font-display-src",
  display: "swap",
});

export const fontVariables = `${fontSans.variable} ${fontDisplay.variable}`;
