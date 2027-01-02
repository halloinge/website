import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { ideas, stages, testLabels, practiceGroups } from "../app/roadmap/milestones.ts";

const entries = [...stages, ...ideas];

test("roadmap anchors are unique and proposed versions follow the first release in order", () => {
  assert.equal(new Set(entries.map(entry => entry.id)).size, entries.length);
  // Several independently expandable ideas can share a release within a phase.
  let previous = stages.at(-1);
  for (const idea of ideas) {
    assert.match(idea.version, /^v\d+\.\d+\.\d+$/);
    const order = idea.version.localeCompare(previous.version, "en", { numeric: true });
    assert.ok(order > 0 || (order === 0 && idea.label === previous.label), idea.id);
    previous = idea;
  }
  const labels = ideas.map(entry => entry.label);
  const ranges = labels.filter((label, index) => label !== labels[index - 1]);
  assert.equal(ranges.length, new Set(labels).size, "Each navigation link must cover one continuous range");
});

test("roadmap entries have versions, details and translations in both languages", () => {
  for (const lang of ["de", "en"]) {
    const dictionary = JSON.parse(readFileSync(new URL(`../locales/${lang}.json`, import.meta.url)));
    for (const { id, version, label, title, text, items, link, remaining, test } of entries) {
      assert.ok(version && items.length, id);
      const keys = [label, title, text, ...items];
      if (link) keys.push(link.title);
      if (remaining) keys.push(remaining);
      if (test) keys.push(testLabels[test.kind], test.detail);
      if (test?.result) keys.push(test.result);
      for (const key of keys) {
        assert.ok(dictionary[key]?.trim(), `${lang} missing ${key}`);
      }
    }
  }
});

test("every feature has an explicit test result or a specific pending check", () => {
  for (const { id, test, remaining } of ideas) {
    assert.ok(test && Object.hasOwn(testLabels, test.kind), id);
    assert.ok(test.detail.trim(), id);
    if (remaining !== undefined) assert.ok(remaining.trim(), id);
  }
  for (const id of ["living-room-demo", "family-help", "pointer", "memory-map", "coffee", "feedback", "day-review", "photo-albums", "visits", "assistant-usage", "offline", "family-time", "shared-exercises", "video-greetings"]) {
    const { test } = ideas.find(item => item.id === id);
    assert.equal(test.kind, "verified", id);
    assert.equal(test.result, undefined, id);
  }
  assert.equal(ideas.find(item => item.id === "setup").test.kind, "device");
  const platforms = ideas.find(item => item.id === "platforms");
  assert.equal(platforms.remaining, undefined);
  assert.equal(platforms.test.kind, "device");
  assert.match(platforms.test.detail, /echten Geräten/);
  assert.match(platforms.test.detail, /noch nicht für die Stores freigegeben/);
  assert.ok(platforms.items.some(item => item.includes("Benachrichtigungen")));
  for (const id of ["setup", "omat-tv", "captions", "tv-library", "share-screen", "mobile-data"]) {
    const item = ideas.find(entry => entry.id === id);
    assert.equal(item.remaining, undefined, id);
    assert.notEqual(item.test.kind, "verified", id);
    assert.ok(item.test.result?.trim(), id);
    assert.notEqual(item.test.result, item.test.detail, id);
  }
});

test("each pending task belongs to one practice group and has a separate local result", () => {
  const pending = ideas.filter(item => item.test.kind !== "verified");
  const grouped = practiceGroups.flatMap(group => group.features);
  assert.equal(ideas.length, 34);
  assert.equal(pending.length, 20);
  assert.deepEqual(grouped.toSorted(), pending.map(item => item.id).toSorted());
  const ids = [...entries, ...practiceGroups].map(entry => entry.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const { id, test } of pending) {
    assert.ok(test.result?.trim(), id);
    assert.notEqual(test.result, test.detail, id);
  }
});

test("roadmap status labels, summaries and checks are localised", () => {
  const page = ["page.tsx", "PracticeChecklist.tsx"].map(file =>
    readFileSync(new URL("../app/roadmap/" + file, import.meta.url), "utf8")).join("\n");
  const keys = [...page.matchAll(/(?:\bt\(|\bintro=|\b(?:title|description|detail): )"([^"]+)"/g)]
    .map(match => match[1]);
  for (const lang of ["de", "en"]) {
    const dictionary = JSON.parse(readFileSync(new URL(`../locales/${lang}.json`, import.meta.url)));
    for (const key of [...keys, ...practiceGroups.flatMap(group => [group.title, group.preparation]), "Umgesetzt", "Teilweise umgesetzt", ...Object.values(testLabels)]) {
      assert.ok(dictionary[key]?.trim(), `${lang} missing ${key}`);
      for (const variable of key.match(/\{\{\w+\}\}/g) ?? []) {
        assert.ok(dictionary[key].includes(variable), lang + " missing " + variable);
      }
    }
  }
});
