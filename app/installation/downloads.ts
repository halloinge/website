const origin = "https://omat.wirewire.de";
export const appDownloads = [
  { title: "Windows", note: "Installer · x64", steps: "Die EXE öffnen, den Installationsschritten folgen und Hallo Inge starten.", links: [{ key: "windows", label: "Windows herunterladen" }] },
  { title: "macOS", note: "Intel & Apple Silicon", steps: "Die DMG öffnen und die App in den Programme-Ordner ziehen.", links: [{ key: "macos", label: "Mac herunterladen" }] },
  { title: "Android", note: "Tablet · APK", steps: "Die APK auf dem Tablet öffnen und die Installation für diese Downloadquelle erlauben.", links: [{ key: "android", label: "APK herunterladen" }] },
  { title: "Linux", note: "x64 & ARM64", steps: "Das passende DEB-Paket installieren oder die AppImage ausführbar machen und starten.", links: [{ key: "linux-x64-deb", label: "x64 · DEB" }, { key: "linux-x64-appimage", label: "x64 · AppImage" }, { key: "linux-arm64-deb", label: "ARM64 · DEB" }, { key: "linux-arm64-appimage", label: "ARM64 · AppImage" }] },
];

export async function getAppDownloads(platform?: string) {
  return Promise.all(appDownloads.filter((app) => !platform || app.title.toLowerCase() === platform).map(async (app) => ({ ...app, links: await Promise.all(app.links.map(async (link) => {
    const href = `${origin}/downloads/desktop/${link.key}`;
    let available = false;
    try {
      const response = await fetch(href, { headers: { Range: "bytes=0-0" }, next: { revalidate: 300 }, signal: AbortSignal.timeout(6000) });
      available = [200, 206].includes(response.status) && (response.headers.get("content-disposition") ?? "").includes("attachment");
      await response.body?.cancel();
    } catch { /* The page remains usable when the download service is offline. */ }
    return { ...link, href, available };
  })) })));
}
