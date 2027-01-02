import { restoreTemplate, loadPrebuilt } from "../lib/image-builder/prebuilt.ts";

const directory = process.env.IMAGE_BUILDER_PREBUILT_DIR || "";
const digest = process.env.IMAGE_BUILDER_PREBUILT_SHA256 || "";
const assets = process.env.IMAGE_BUILDER_ASSET_MANIFEST_SHA256 || "";

await restoreTemplate(directory, digest, assets);
const image = await loadPrebuilt(directory, digest, assets);
console.log("Restored and verified the neutral installer.", image.bytes, image.rawSha256);
