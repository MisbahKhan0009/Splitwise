import type { Theme } from "@/types";

export type { Theme };

export const THEMES: { id: Theme; label: string; description: string; dark?: boolean }[] = [
  { id: "crystal", label: "Ledger", description: "Cool stone with teal accents" },
  { id: "obsidian", label: "Obsidian", description: "Deep dark with teal glow", dark: true },
  { id: "mist", label: "Mist", description: "Soft light with cyan tones" },
  { id: "aurora", label: "Aurora", description: "Light with violet accents" },
  { id: "slate", label: "Slate", description: "Neutral dark with steel blue", dark: true },
  { id: "arctic", label: "Arctic", description: "Crisp icy light blues" },
];
