import { CodeIcon, CubeIcon, HardDrivesIcon, PlugsConnectedIcon, RocketLaunchIcon } from "@phosphor-icons/react/ssr";
import { flattenTree, type Folder, type Item, type Node, type Root } from "fumadocs-core/page-tree";
import { repositoryUrl } from "@/lib/github";
import { ExternalLinkIcon } from "../components/ExternalLink";
import { source } from "@/lib/source";
import schema from "@/public/openapi/companion.json";
import { LegacySoon } from "./DocsCallout";

function branch(name: string, children: Node[], icon?: Folder["icon"]): Folder {
  return { type: "folder", name, icon, children };
}

function example(name: string, path: string): Item {
  return { type: "page", name, url: `${repositoryUrl}/blob/main/${path}`, external: true, icon: <ExternalLinkIcon /> };
}

// The two largest resources need a second level to keep each list scannable.
function subgroup(tag: string, path: string) {
  const part = path.split("/")[tag === "Apps" ? 3 : 2];
  if (tag === "Devices") {
    if (["pair", "me"].includes(part) || /\/(device-key|last-seen)$/.test(path)) return "Pairing & keys";
    if (part === "youtube") return "YouTube";
    if (["news", "photos", "official-warnings", "daily-routine-responses", "photo-hunt"].includes(part)) return "Content & routines";
    return "Management";
  }
  if (tag === "Apps") {
    if (part === "photos") return "Photos & home screen";
    if (part === "calendar") return "Calendar";
    if (part === "anabox" || part === "medication-intakes") return "Medication";
    return "Settings & content";
  }
}

// Keep long OpenAPI summaries in the reference and use short action labels in the tree.
const actions: Record<string, string> = {
  "POST /devices/pair": "Start pairing",
  "POST /devices/pair/{pairingId}/claim": "Claim pairing",
  "POST /devices/pair/{pairingId}/exchange": "Exchange secret",
  "GET /devices/me": "Current device",
  "GET /devices/{deviceId}/last-seen": "Last contact",
  "DELETE /devices/{deviceId}/device-key": "Revoke device key",
};

function companionGroups(pages: Item[]) {
  // The MDX generator stores METHOD /path as the operation description.
  const operations = new Map<string, { method: string; tag: string; path: string }>();
  for (const [path, methods] of Object.entries(schema.paths)) {
    for (const [verb, operation] of Object.entries(methods)) {
      const method = verb.toUpperCase();
      operations.set(`${method} ${path}`, { method, path, tag: operation.tags?.[0] ?? "Other" });
    }
  }

  const resources = new Map<string, Folder>();

  for (const page of pages) {
    const key = String(page.description);
    const operation = operations.get(key);
    if (!operation) throw new Error(`Missing OpenAPI operation for ${page.url}`);
    const { method, tag, path } = operation;
    if (!resources.has(tag)) resources.set(tag, branch(tag, []));
    const resource = resources.get(tag)!;
    const sub = subgroup(tag, path);
    let parent = resource;
    if (sub) {
      const group = resource.children.find((child): child is Folder => child.type === "folder" && child.name === sub);
      parent = group ?? branch(sub, []);
      if (!group) {
        if (sub === "Pairing & keys") resource.children.unshift(parent);
        else resource.children.push(parent);
      }
    }
    parent.children.push({
      ...page,
      name: actions[key] ?? page.name,
      icon: <span key={page.url} className="docs-method" data-method={method}>{method}</span>,
    });
  }
  const first = ["Devices", "Apps"];
  return [...resources.entries()]
    .sort(([a], [b]) => Number(first.includes(b)) - Number(first.includes(a)))
    .map(([, group]) => group);
}

// Group by task independently of the public URLs and generated file paths.
// Fumadocs uses this same tree for the desktop sidebar, drawer and breadcrumbs.
function docsNavigation(tree: Root): Root {
  const pages = flattenTree(tree.children);
  function page(url: string, label?: string) {
    const item = pages.find(p => p.url === url);
    if (!item) throw new Error(`Missing documentation page ${url}`);
    return label ? { ...item, name: label } : item;
  }
  const operations = pages.filter(item => item.url.startsWith("/api/companion/"));

  return {
    ...tree,
    children: [
      page("/"),
      branch("Get started", [
        page("/technical/development", "Local development"),
        page("/technical/architecture"),
        example("Companion setup", "companion/README.md#development"),
      ], <RocketLaunchIcon aria-hidden />),
      branch("Build an app", [
        example("Your first checklist", "apps/examples/private.wochenmarkt-1.0.0.omat"),
        example("Manifest & permissions", "docs/apps.md#rechte-und-grenzen"),
        example("Interactive apps", "docs/community-apps.md#sdk-2-für-eigene-ansichten"),
        page("/technical/app-icons", "App icons"),
        example("Test & publish", "docs/community-apps.md#beispiel-veröffentlichen"),
      ], <CubeIcon aria-hidden />),
      branch("Integrate", [
        page("/api/authentication"),
        page("/api/device-pairing", "Pair a device"),
        page("/api/websockets", "Realtime & calls"),
      ], <PlugsConnectedIcon aria-hidden />),
      branch("API reference", [
        page("/api", "Choose an API"),
        page("/api/device-app", "Device HTTP API"),
        branch("Companion API", [
          page("/api/companion", "Overview & credentials"),
          ...companionGroups(operations),
        ]),
        { ...page("/api/yolo"), icon: <LegacySoon key="yolo-status" /> },
      ], <CodeIcon aria-hidden />),
      branch("Self-host", [
        page("/technical/deployment", "Deployment options"),
        page("/technical/configuration"),
        page("/technical/relay", "Self-hosted relay"),
      ], <HardDrivesIcon aria-hidden />),
    ],
  };
}

export const docsTree = docsNavigation(source.pageTree);
