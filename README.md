# Hallo Inge website and documentation

[Website](https://halloinge.com) · [Application source](https://github.com/halloinge/halloinge)

Original code is available under the [MIT License](LICENSE). Third-party software, media, fonts and trademarks retain their respective terms.

The Next.js website uses English by default at `/` and all unprefixed product routes. German content is available at `/de` and `/de/...`, using the same page components. Old `/en/...` URLs permanently redirect to their unprefixed equivalents. Technical documentation and the API reference live in Fumadocs at `/docs` and are maintained in English.

## Development

```bash
npm ci
npm run dev
```

`postinstall` generates the Fumadocs collection. Next.js also regenerates it during development and builds. Do not edit `.source/`.

```bash
npm run typecheck
npm run lint
npm run build
```

### Universal USB download

For local testing, set `HALLO_INGE_USB_DIR` in `.env.development.local` to the directory containing the verified, unbooted `Hallo-Inge-Universal-Dell-7320.img.gz`. Keep it outside the website. Set `HALLO_INGE_USB_SETUP=legacy` for the older test build that asks for a local account. Leave it unset for the version with **Am Gerät**.

The installation page checks the file at request time. The server streams only this filename via `/api/downloads/usb`, with support for resuming downloads. If the file is absent, the page shows an availability notice and the endpoint returns 404. Never use personalised, previously booted or internal-drive installer images here.

## Deployment

Build the website from this directory. The production container listens on port 3000.

```bash
docker build -t halloinge-website .
docker run --rm -p 127.0.0.1:3000:3000 halloinge-website
```

The optional [image builder](image-builder/README.md) runs separately. Supply its credentials at runtime and keep device images and private state outside the repository.

## Website translations

German and English share the same pages. `proxy.ts` sets the language and internal path in the request headers. The rewrite in `next.config.mjs` maps `/de/...` to the existing route. Do not create separate German or English page trees. The language switch retains the current path, query parameters and hash. Technical documentation remains English at `/docs`.

Use `t("German source phrase")` for plain text and `<Trans>` for complete messages containing inline markup or interpolated values. Keep `locales/de.json` and `locales/en.json` in sync. Key and namespace separators are disabled, so punctuation remains literal. Product screenshots may still show the device app's German UI.

Server components use the request-scoped `getTranslation()` from `lib/i18n-server.ts`; client components use `useTranslation()` inside `I18nProvider`. Use `app/LocaleLink.tsx` for internal navigation so German pages retain `/de`. Assets, downloads, external URLs and `/docs` remain unprefixed. Server redirects use the translation helper's `href()`. Use `pageMetadata()` for translated titles, descriptions, canonical URLs and language alternates.

Both languages use the shared search index, translated before matching queries. `featureGroups.ts` and `deviceData.ts` contain shared product data, independent of server components.

Run the routing and dictionary regression checks with Node 22.18+:

```bash
node --test tests/i18n-routing.test.mjs
```

## Documentation

Write Markdown/MDX in `content/docs/`. Every page needs a `title` and should have a `description`. Use each folder's `meta.json` to order navigation. The docs have a separate Fumadocs layout, table of contents and search at `/api/search`.

Technical documentation is English. Everyday guides currently use English too. Legacy `/dokumentation` redirects to `/docs`; the `#fragen` and `#betrieb` anchors are retained on the new landing page.

## API reference

The companion API reference uses `fumadocs-openapi` and the checked-in snapshot at `public/openapi/companion.json`. Each operation has its own searchable MDX page. Request examples and schemas are shown without a live request playground.

Regenerate from the saved snapshot:

```bash
npm run docs:generate
```

Refresh from the deployed companion API's public `/openapi.json`, then regenerate:

```bash
npm run docs:refresh-api
```

Refresh is explicit; normal builds never download API schemas. Review schema changes before publishing. The snapshot documents the deployed API, which may differ from unshipped source changes. Update the retrieval date and operation/path counts in `content/docs/api/index.mdx` after refreshing.

The generator only removes obsolete MDX files carrying its own generated marker. Handwritten guides and the companion API index remain untouched. Device-app HTTP, pairing, YOLO and WebSocket documentation is maintained alongside the generated companion reference and should be reviewed when those services change.
