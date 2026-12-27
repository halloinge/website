// This guide lives in the English docs, outside the platform-specific routes.
export const relayGuide = {
  href: "/docs/technical/relay",
  title: "Eigenes Relay betreiben",
  label: "Fernzugriff · Docker Compose",
  text: "Verbinde die Companion App über deinen eigenen Server. Die API und die Datenbank bleiben auf dem Tablet.",
};

export const installationMethods = [
  { slug: "balena", title: "balenaOS", label: "Dell-Tablet · balenaCloud", text: "Installiere einen Kiosk auf der internen SSD des Dell Latitude 7320 Detachable. Er öffnet eine gehostete Version von Hallo Inge.", group: "device" },
  { slug: "windows", title: "Windows", label: "Tablet & PC · x64", text: "Hallo Inge mit dem Windows-Installer auf einem vorhandenen Gerät installieren.", group: "device" },
  { slug: "macos", title: "macOS", label: "Intel & Apple Silicon", text: "Die App „Hallo Inge“ herunterladen und auf deinem Mac installieren.", group: "device" },
  { slug: "android", title: "Android", label: "Tablet · APK", text: "Hallo Inge als APK herunterladen und auf dem Android-Tablet einrichten.", group: "device" },
  { slug: "linux", title: "Linux", label: "x64 & ARM64", text: "Das passende DEB-Paket oder AppImage für deinen Linux-Rechner auswählen.", group: "device" },
  { slug: "dokploy", title: "Dokploy", label: "Server · Docker Compose", text: "Die Geräte-App und den YOLO-Dienst mit Docker Compose selbst betreiben.", group: "server" },
  { slug: "coolify", title: "Coolify", label: "Server · Dockerfile", text: "Den Server für Hallo Inge über das Dockerfile auf deiner eigenen Infrastruktur bereitstellen.", group: "server" },
] as const;
