[![Hallo Inge — The open senior tablet. A family video call between a tablet and a phone.](https://raw.githubusercontent.com/halloinge/.github/main/profile/hallo-inge.svg)](https://halloinge.com/#einblicke)

<p align="center">
  <strong><a href="https://halloinge.com">Website</a></strong> &nbsp; · &nbsp;
  <strong><a href="https://docs.halloinge.com/">Documentation</a></strong> &nbsp; · &nbsp;
  <strong><a href="https://github.com/halloinge/halloinge/discussions">Discussions</a></strong>
</p>

**This repository powers [halloinge.com](https://halloinge.com)**, the website and documentation for Hallo Inge.
Visitors can try the tablet in their browser, learn how to set it up for a family member
and explore the APIs behind the device and companion apps.

> [!NOTE]
> Looking for the device app, companion app or API server? You’ll find all three in
> [halloinge/halloinge](https://github.com/halloinge/halloinge).

## Get started

- **Try the demo** in [English](https://halloinge.com/#einblicke) or [Deutsch](https://halloinge.com/de#einblicke). Switch from one call button to three favorites or the full menu.
- **Set up a tablet** with the [getting started guide](https://halloinge.com/hilfe/getting-started) or follow the [family setup guide](https://halloinge.com/hilfe/family-setup).
- **Contribute** by [running the site locally](#development), [improving a translation](#website-translations) or [writing a guide](#documentation).
- **Join the community** to [ask a question](https://github.com/halloinge/halloinge/discussions/categories/q-a) or [suggest an idea](https://github.com/halloinge/halloinge/discussions/categories/ideas). English and German are welcome.

## Explore the repository

| Area | Where to start |
| --- | --- |
| [Website](app/) | Next.js pages, the [interactive tablet demo](app/tablet/TabletDemo.tsx) and [site search](app/searchIndex.ts) |
| [Translations](locales/) | German and English dictionaries for the product pages |
| [Documentation](content/docs/) | Fumadocs pages for [everyday use](content/help/), [hosting and development](content/docs/technical/) and the [API reference](content/docs/api/) |
| [Public files](public/) | Screenshots, icons, installation files and the saved OpenAPI schema |
| [Image builder](image-builder/README.md) | Optional worker for preparing device images |
| [Tests](tests/) | Checks for language routing, the app catalog, the roadmap and the image builder |

## Development

Use Node.js 24 to match the [Docker build](Dockerfile). From the repository root, run

```bash
npm ci
npm run dev
```

Open the local [English website](http://localhost:3000), [German website](http://localhost:3000/de)
or [documentation](http://docs.localhost:3000/). The `postinstall` script generates the
Fumadocs collection. Next.js regenerates it during development and builds, so edit
[the MDX sources](content/docs/) directly and leave `.source/` untouched.

### Check your changes

```bash
node --test tests/*.test.mjs tests/image-builder/*.test.mjs
npm run typecheck
npm run lint
npm run build
```

### Universal USB download

For local testing, keep the verified, unbooted `Hallo-Inge-Universal-Dell-7320.img.gz`
outside the website directory. Set these options in `.env.development.local`.

| Variable | Value |
| --- | --- |
| `HALLO_INGE_USB_DIR` | Directory containing the image |
| `HALLO_INGE_USB_SETUP` | Leave unset for **Am Gerät**. Use `legacy` for the older test build that asks for a local account. |

The installation page checks availability on each request. The [download endpoint](app/api/downloads/usb/route.ts)
at `/api/downloads/usb` streams only that filename and supports resuming downloads.
If the file is absent, the page displays a notice and the endpoint returns HTTP 404.

> [!IMPORTANT]
> Never serve personalized images, images that have already booted or installers for the internal drive.

### Android downloads

Set `HALLO_INGE_ANDROID_DIR` to a directory containing the signed
`Hallo-Inge-Android.apk` and `SHA256SUMS`. The app needs version code 5 or later.
With both download directories configured and `HALLO_INGE_USB_SETUP=legacy`, run
`node --env-file=.env.development.local scripts/prepare-downloads.mjs` to stage the
files and verify their checksums. Mount the resulting directory read-only at
`/downloads` in the website container. Check that `/api/downloads/usb` and
`/api/downloads/android` support HEAD and byte-range requests after deployment.

## Website translations

English and German share the same page components. English uses `/` and unprefixed
product routes. German uses `/de` and `/de/…`. The language switch keeps the current
path, query parameters and fragment.

- **Routing.** [The proxy](proxy.ts) sets the language and internal path in request headers and permanently redirects old `/en/…` URLs. [Next.js rewrites](next.config.mjs) map German URLs to the same pages.
- **Copy.** Use `t("German source phrase")` for plain text and `<Trans>` for complete messages with markup or interpolated values. Keep [German](locales/de.json) and [English](locales/en.json) in sync. Key and namespace separators are disabled, so punctuation stays literal.
- **Components.** Use the request-scoped [`getTranslation()`](lib/i18n-server.ts) in server components and `useTranslation()` inside [`I18nProvider`](app/I18nProvider.tsx) in client components.
- **Links and metadata.** Use [`LocaleLink`](app/LocaleLink.tsx) for internal navigation, `href()` for server redirects and `pageMetadata()` for translated titles, descriptions, canonical URLs and language alternates. Assets, downloads, external URLs and `/docs` stay unprefixed.
- **Search.** Both languages use the [same index](app/searchIndex.ts). The site translates entries before matching queries. [Feature groups](app/featureGroups.ts) and [device data](app/deviceData.ts) are shared independently of server components.

Keep the original German screenshots in place. Put English versions in the
corresponding `screenshots/en/` or `mockups/en/` directory. Update the image
descriptions and the matching press archive when replacing press assets.
To check routing and dictionary consistency on Node.js 22.18 or later, run

```bash
node --test tests/i18n-routing.test.mjs
```

## Documentation

[Developer documentation](https://docs.halloinge.com/) uses Fumadocs with its
own layout, table of contents and search at `/api/search`. Write technical guides
and API pages in English.

1. Add an MDX page under [content/docs/](content/docs/) with a title and description.
2. Set its position in the folder’s `meta.json` and add it to [the sidebar](app/docs/navigation.tsx).
3. Preview the page at [docs.localhost:3000](http://docs.localhost:3000/).

Publish product guides in [German](content/help/de/) and [English](content/help/en/)
with matching section IDs. Link to them from the help overview and website search.
Old links under `/docs` redirect to the appropriate developer page or help guide.
Run `PORT=3000 node --test tests/docs.integration.mjs` against a running production
build to verify routes, redirects and search.

## API reference

The [companion API reference](https://docs.halloinge.com/api/companion) uses
`fumadocs-openapi` and the [saved OpenAPI snapshot](public/openapi/companion.json).
Each operation has a searchable MDX page with examples and schemas. Examples are read-only.

| Task | Command |
| --- | --- |
| Rebuild the reference from the saved snapshot | `npm run docs:generate` |
| Download the deployed companion API’s public `/openapi.json` and rebuild | `npm run docs:refresh-api` |

Regular builds use the saved snapshot. It reflects the deployed API and may differ
from unreleased changes. After a refresh, review the schema diff and update the
retrieval date, operation count and path count in the [API index](content/docs/api/index.mdx).

The [generator](scripts/generate-api-docs.mjs) removes only obsolete MDX files carrying
its own marker. It preserves the API index and handwritten guides. Review the device
HTTP, pairing, YOLO and WebSocket guides when their services change.

## Deployment

Build and run the website container from the repository root. It listens on port `3000`.

```bash
docker build -t halloinge-website .
docker run --rm -p 127.0.0.1:3000:3000 halloinge-website
```

The optional [image builder](image-builder/README.md) runs separately. Supply its
credentials at runtime and keep device images and private state outside the repository.

## License

Original code is available under the [MIT License](LICENSE). Third-party software,
media, fonts and trademarks retain their respective terms.
