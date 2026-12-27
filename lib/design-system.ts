// Shared by the document root and the colour specimens on the design system page.
export const palette = [
  { token: "--paper", value: "#ffffff", name: "Papier", use: "Hintergrund der Website" },
  { token: "--ink", value: "#14264b", name: "Tinte", use: "Schrift und Fußbereich" },
  { token: "--mist", value: "#e9f1fb", name: "Seeblau", use: "Ausgewählte Ansichten und ruhige Farbflächen" },
  { token: "--highlight", value: "#ffe6b4", name: "Sonnenlicht", use: "Hervorhebungen und Details" },
  { token: "--soft", value: "#f3f6fb", name: "Nebel", use: "Dezente Flächen und Hover-Zustände" },
  { token: "--white", value: "#fffefa", name: "Kreide", use: "Helle Bedienelemente und Schrift auf Tinte" },
  { token: "--accent", value: "#1b51c0", name: "Kobaltblau", use: "Aktionen, aktive Navigation und Tastaturfokus" },
  { token: "--line", value: "#cdd7e6", name: "Blaugrau", use: "Konturen und Trennlinien" },
] as const;

export const spacing = [4, 8, 16, 24, 32, 48] as const;

export const designVariables = Object.fromEntries([
  ...palette.map(({ token, value }) => [token, value]),
  ...spacing.map(size => [`--space-${size}`, `${size}px`]),
]);
