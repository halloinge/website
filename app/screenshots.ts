// German assets keep their original URLs. Each translated capture uses the
// same filename inside the English subdirectory of its gallery.
export function screenshotPath(src: string, language: string) {
  if (language !== "en") return src;

  // One English calendar capture shows all three appointments in both views.
  const path = src.replace("/companion-einfach-kalender.webp", "/companion-kalender.webp");
  return path.replace(/\/(screenshots|mockups)\//, "/$1/en/");
}
