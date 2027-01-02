// This guide lives in the English docs, outside the platform-specific routes.
export const relayGuide = {
  href: "/docs/technical/relay",
  title: "Eigenes Relay betreiben",
  label: "Fernzugriff",
  text: "Dein Server verbindet das Handy mit dem Tablet. Die App und deine Daten bleiben auf dem Tablet.",
};

export const installationMethods = [
  { slug: "windows", title: "Windows", label: "Tablet & PC · x64", text: "Für Windows-Tablets und PCs mit x64-Prozessor.", group: "device" },
  { slug: "macos", title: "macOS", label: "Intel & Apple Silicon", text: "Die App „Hallo Inge“ herunterladen und auf deinem Mac installieren.", group: "device" },
  { slug: "android", title: "Android", label: "Android 8 oder neuer · APK", text: "Verbinde das Tablet mit der App für Angehörige. Über das Internet kannst du Fotos schicken, Einstellungen ändern und per Video anrufen.", group: "device" },
  { slug: "linux", title: "Linux", label: "x64 & ARM64", text: "Das passende DEB-Paket oder AppImage für deinen Linux-Rechner auswählen.", group: "device" },
  { slug: "balena", title: "balenaOS", label: "Dell-Tablet · balenaCloud", text: "Öffnet Hallo Inge von einem Server. Die Installation löscht die interne Festplatte des Dell-Tablets.", group: "device" },
  { slug: "dokploy", title: "Dokploy", label: "Server · Docker Compose", text: "Betreibe die Geräte-App und die Bewegungserkennung auf deinem Server mit Dokploy.", group: "server" },
  { slug: "coolify", title: "Coolify", label: "Server · Dockerfile", text: "Installiere die Geräte-App und die Bewegungserkennung auf deinem Server mit Coolify.", group: "server" },
] as const;
