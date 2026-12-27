import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(["output/image-builder-assets*/**", "output/image-builder-prebuilt*/**", "output/update-2026-10-16/**", "output/image-builder-private*/**", ".next/**", ".source/**", "out/**", "build/**", "next-env.d.ts"]),
]);
