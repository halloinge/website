import "server-only";

// Only check the anonymous configuration endpoint. Never start a pairing session here.
export async function hostedPairingAvailable(android = false) {
  try {
    const url = android ? "https://web.halloinge.com/android/health" : "https://api.omat.wirewire.de/v1/session/config";
    const response = await fetch(url, {
      redirect: "error",
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) return false;
    if (android) return (await response.text()).trim() === "ok";
    const config = await response.json();
    return Object.hasOwn(config, "provider") && !config.setup;
  } catch {
    return false;
  }
}

export const activationUrl = "https://connect.halloinge.com/activate";

export async function activationAvailable() {
  try {
    const response = await fetch(activationUrl, {
      next: { revalidate: 60 },
      redirect: "error",
      signal: AbortSignal.timeout(1800),
    });
    return response.ok && response.headers.get("content-type")?.includes("text/html") === true
      && (await response.text()).includes('action="/activate"');
  } catch {
    return false;
  }
}
