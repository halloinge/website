import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { screenshotPath } from "../app/screenshots.ts";
import { appIcons } from "../lib/brand.ts";
import { contact } from "../lib/contact.ts";
import { pressMockups, pressScreenshots } from "../lib/press-screenshots.ts";
import { localizedHref } from "../lib/i18n-routing.ts";
import { siteNavigation } from "../app/siteNavigation.ts";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("press icons match the website and the gradients in the design guide", () => {
  assert.equal(read("public/presse/hallo-inge-hi.svg"), read("app/icon.svg"));
  for (const { file, gradient } of appIcons) {
    const svg = read(`public/presse/${file}.svg`);
    const stops = Array.from(svg.matchAll(/stop-color="(#[\da-f]{6})"/gi), match => match[1].toUpperCase());
    assert.deepEqual([stops[0], stops.at(-1)], gradient);
    for (const ext of ["svg", "png"]) {
      const url = `/presse/${file}.${ext}`;
      assert.equal(localizedHref(url, "de"), url);
    }
  }
});

test("both screenshot galleries offer full-resolution PNGs and translated captions", () => {
  const dictionaries = ["de", "en"].map(lang => JSON.parse(read(`locales/${lang}.json`)));
  assert.deepEqual(pressScreenshots.map(group => group.icon).sort(), appIcons.map(app => app.file).sort());
  for (const { app, width, height, images } of pressScreenshots) {
    assert.ok(images.length);
    for (const { file, title, alt } of images) {
      const path = `/presse/screenshots/${file}`;
      for (const language of ["de", "en"]) {
        const src = screenshotPath(path, language);
        const png = readFileSync(new URL("../public" + src, import.meta.url));
        assert.equal(png.toString("ascii", 1, 4), "PNG");
        assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [width, height]);
        assert.equal(localizedHref(src, language), src);
      }
      for (const dict of dictionaries) assert.ok(dict[app] && dict[title] && dict[alt], file);
    }
  }
});

test("tablet and phone mockups have transparent PNGs and localized captions", () => {
  const dictionaries = ["de", "en"].map(lang => JSON.parse(read(`locales/${lang}.json`)));
  assert.deepEqual(pressMockups.map(item => item.file).sort(), ["hallo-inge-smartphone.png", "hallo-inge-tablet.png"]);
  for (const { file, width, height, title, alt } of pressMockups) {
    for (const language of ["de", "en"]) {
      const path = screenshotPath(`/presse/mockups/${file}`, language);
      const png = readFileSync(new URL("../public" + path, import.meta.url));
      assert.equal(png.toString("ascii", 1, 4), "PNG");
      assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [width, height]);
      assert.equal(png[25], 6, "PNG must include an alpha channel (RGBA)");
      assert.equal(localizedHref(path, language), path);
    }
    for (const dict of dictionaries) assert.ok(dict[title] && dict[alt], file);
  }
});

test("press copy, contact and navigation match in both languages", () => {
  for (const lang of ["de", "en"]) {
    const dictionary = JSON.parse(read(`locales/${lang}.json`));
    const text = read(`public/presse/hallo-inge-${lang}.txt`);
    assert.ok(text.includes(contact.name) && text.includes(contact.email));
    assert.ok(Object.values(dictionary).includes(text.split("\n\n")[1]));
    for (const href of ["/presse", "/impressum", "/datenschutz", "/designsystem#logo"]) {
      const page = siteNavigation.find(entry => entry.href === href);
      assert.ok(page && dictionary[page.title] && dictionary[page.text] && dictionary[page.keywords]);
      assert.equal(localizedHref(href, lang), (lang === "de" ? "/de" : "") + href);
    }
  }
});
