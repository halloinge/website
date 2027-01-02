import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { apps, categories, sources } from "../app/apps/catalog.ts";
import { getAppPreview } from "../app/apps/previews.ts";
import { screenshotPath } from "../app/screenshots.ts";
import { showcaseApps } from "../app/showcaseApps.ts";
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
  }
});

test("each app has separate English and German screenshots for both devices", () => {
  const images = new Set();
  for (const app of apps) {
    for (const [index, language] of ["de", "en"].entries()) {
      const preview = getAppPreview(app.id, language);
      for (const path of [preview.tabletImage, preview.companionImage]) {
        assert.equal(path.startsWith("/screenshots/en/"), language === "en", path);
        assert.ok(!images.has(path), `Duplicate screenshot for ${app.id}: ${path}`);
        images.add(path);
        assert.ok(existsSync(new URL(`../public${path}`, import.meta.url)), path);
      }
      const dictionary = translations[index];
      assert.ok(dictionary[preview.tabletAlt]?.trim(), app.id);
      assert.ok(dictionary[preview.companionAlt]?.trim(), app.id);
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
    for (const title of ["Hörbücher", "Videogrüße", "Suchbilder", "Wortgruppen"]) {
      const app = apps.find(item => item.name === title);
      assert.equal(searchSite(dictionary[title], entries)[0].href, `/apps/${app.id}`);
    }
    assert.equal(searchSite("not-an-app", entries).length, 0);
  }
});

test("carousel captions and device previews are available in both languages", () => {
  for (const preview of showcaseApps) {
    for (const src of [preview.tabletImage, preview.companionImage]) {
      for (const language of ["de", "en"]) {
        const path = screenshotPath(src, language);
        assert.ok(existsSync(new URL(`../public${path}`, import.meta.url)), path);
      }
    }
    for (const dictionary of translations) {
      for (const key of [preview.name, preview.eyebrow, preview.title, preview.summary, preview.tabletText,
        preview.companionText, preview.tabletAlt, preview.companionAlt]) {
        assert.ok(dictionary[key]?.trim(), key);
      }
    }
  }
});
