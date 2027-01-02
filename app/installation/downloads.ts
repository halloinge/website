import { getAndroidPackage } from "@/lib/android-package";

export const webAppUrl = "https://omat.wirewire.de";
export const appDownloads = [
  { title: "Windows", note: "Installer · x64", steps: "Prüfe unter „Einstellungen → System → Info → Systemtyp“, ob dort „x64“ steht. Öffne dann die Datei „AvatarMediKi-windows-x64.exe“. AvatarMediKi ist der technische Name von Hallo Inge.", links: [{ key: "windows", label: "Hallo Inge für Windows herunterladen" }] },
  { title: "macOS", note: "Intel & Apple Silicon", steps: "Die DMG öffnen und die App in den Programme-Ordner ziehen.", links: [{ key: "macos", label: "Hallo Inge für Mac herunterladen" }] },
  { title: "Android", note: "Android 8 oder neuer · APK", steps: "Öffne „Hallo-Inge-Android.apk“ auf dem Tablet. Erlaube bei Bedarf die Installation aus dieser Quelle und entziehe die Erlaubnis danach wieder.", links: [{ key: "android", label: "Hallo Inge für Android herunterladen" }] },
  { title: "Linux", note: "x64 & ARM64", steps: "Das passende DEB-Paket installieren oder die AppImage ausführbar machen und starten.", links: [{ key: "linux-x64-deb", label: "x64 · DEB" }, { key: "linux-x64-appimage", label: "x64 · AppImage" }, { key: "linux-arm64-deb", label: "ARM64 · DEB" }, { key: "linux-arm64-appimage", label: "ARM64 · AppImage" }] },
];

async function downloadInfo(link: { key: string; label: string }) {
  if (link.key === "android") {
    const apk = await getAndroidPackage();
    return { ...link, href: "/api/downloads/android", available: !!apk, size: apk?.size };
  }

  const href = `${webAppUrl}/downloads/desktop/${link.key}`;
  let available = false;
  let size: number | undefined;
  try {
    const response = await fetch(href, {
      headers: { Range: "bytes=0-0" },
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(6000),
    });
    available = [200, 206].includes(response.status) &&
      (response.headers.get("content-disposition") ?? "").includes("attachment");
    const length = Number(response.status === 206
      ? response.headers.get("content-range")?.split("/")[1]
      : response.headers.get("content-length"));
    if (available && Number.isSafeInteger(length) && length > 0) size = length;
    await response.body?.cancel();
  } catch { /* The page remains usable when the download service is offline. */ }
  return { ...link, href, available, size };
}

export async function getAppDownloads(platform?: string) {
  const platforms = appDownloads.filter((app) => !platform || app.title.toLowerCase() === platform);
  return Promise.all(platforms.map(async (app) => ({
    ...app,
    links: await Promise.all(app.links.map(downloadInfo)),
  })));
}
