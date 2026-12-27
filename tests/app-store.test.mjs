import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { apps, categories, sources } from "../app/apps/catalog.ts";
import { showcaseById } from "../app/showcaseApps.ts";
import { searchSite } from "../app/search.ts";

const translations = ["de", "en"].map(lang =>
  JSON.parse(readFileSync(new URL(`../locales/${lang}.json`, import.meta.url)))
);

test("app links are unique and assets and translations exist", () => {
  assert.equal(new Set(apps.map(app => app.id)).size, apps.length);
  for (const app of apps) {
    assert.match(app.id, /^[a-z0-9-]+$/);
    for (const key of [app.name, app.summary, app.detail, categories[app.category], sources[app.source ?? "builtin"]]) {
      for (const dictionary of translations) assert.ok(dictionary[key], key);
    }
    assert.ok(existsSync(new URL(`../public/menu-icons/${app.id}.png`, import.meta.url)), app.id);
    if (app.preview) {
      const preview = showcaseById[app.preview];
      for (const path of [preview.tabletImage, preview.companionImage]) {
        assert.ok(existsSync(new URL(`../public${path}`, import.meta.url)), path);
      }
    }
  }
});

test("app search matches names and descriptions in either language", () => {
  for (const dictionary of translations) {
    const entries = apps.map(app => ({
      title: dictionary[app.name], text: dictionary[app.summary],
      category: dictionary[categories[app.category]], href: `/apps/${app.id}`,
    }));
    assert.equal(searchSite("SPOTIFY", entries)[0].href, "/apps/spotify");
    assert.equal(searchSite(dictionary.Radio, entries)[0].href, "/apps/radio");
    assert.equal(searchSite("not-an-app", entries).length, 0);
  }
});
