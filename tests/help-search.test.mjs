import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { helpGroups } from "../app/hilfe/questions.ts";
import { appKeywords, searchSite } from "../app/search.ts";
import { cachedFeed, fetchFeed } from "../lib/community-search.ts";

const faqs = helpGroups.flatMap(group => group.questions);

test("help questions have distinct links and complete translations", () => {
  assert.equal(new Set(faqs.map(item => item.id)).size, faqs.length);
  for (const language of ["de", "en"]) {
    const dictionary = JSON.parse(readFileSync(new URL("../locales/" + language + ".json", import.meta.url)));
    for (const { id, question, answer, action } of faqs) {
      assert.match(id, /^[a-z0-9-]+$/);
      for (const key of [question, answer, action]) assert.ok(dictionary[key]?.trim(), key);
    }
  }
});

test("questions, synonyms and spelling lead to the relevant help answer", () => {
  const entries = faqs.map(item => ({
    href: "/hilfe#" + item.id, title: item.question, text: item.answer, keywords: item.keywords, category: "Hilfe",
  }));
  for (const [phrase, id] of [
    ["Was kostet Hallo Inge?", "kosten"], ["Preis", "kosten"], ["iPad", "geraete"],
    ["Login", "anmelden"], ["Wo finde ich den QR Code?", "qr-code"],
    ["Was mache ich, wenn die Verbindung fehlt?", "verbindung"], ["Fotos schicken", "fotos"],
    ["Wie teste ich einen Anruf?", "probeanruf"],
    ["Ich höre nichts", "kamera"], ["Anruf geht nicht", "kamera"],
    ["Schwarzer Bildschirm", "startproblem"], ["Tablet startet nicht", "startproblem"],
    ["QR Code geht nicht", "qr-code"], ["WLAN Passwort", "wlan"],
  ]) assert.equal(searchSite(phrase, entries)[0]?.href, "/hilfe#" + id, phrase);
});

test("app searches prefer the photo album, preserve one result per link and ignore punctuation", () => {
  const album = { href: "/apps/photos", title: "Fotoalbum", text: "Diashow", keywords: appKeywords("photos"), category: "Familie" };
  const other = { href: "/apps/quiz", title: "Bilderquiz", text: "Radiosender", category: "Spiel" };
  const guide = { href: "/hilfe/family-setup", title: "Für die Familie einrichten", text: "Fotos teilen", category: "Hilfe" };
  assert.deepEqual(searchSite("Fotos schicken", [guide, other]), [guide]);
  assert.deepEqual(searchSite("send photos", [{ ...other, text: "Bilder und Radiosender" }]), []);
  for (const term of ["Bilder schicken", "FOTOS SCHICKEN!", "Bilder senden", "Send photos"]) {
    assert.equal(searchSite(term, [other, album, album])[0]?.href, album.href);
  }
  assert.equal(searchSite("Fotoalbum", [album, album]).length, 1);
  assert.deepEqual(searchSite("...", [album]), []);
});

test("GitHub indexes public issues across pages and comments, excludes PRs and never follows supplied URLs", async () => {
  const calls = [];
  const { entries, unavailable } = await fetchFeed("issues", async url => {
    calls.push(url);
    if (url.includes("issues/comments")) return Response.json([{ issue_url: "https://api.github.com/repos/halloinge/halloinge/issues/12", body: "Tablet starts again" }]);
    if (url.endsWith("page=2")) return Response.json([{ number: 12, title: "WLAN", body: "**offline**", comments: 1, state: "closed", html_url: "https://example.invalid" }]);
    return Response.json([{ number: 11, title: "Fix", pull_request: {} }], { headers: { Link: '<https://example.invalid>; rel="next"' } });
  });
  assert.equal(unavailable, false);
  assert.equal(calls.length, 3);
  assert.ok(calls.every(url => url.startsWith("https://api.github.com/repos/halloinge/halloinge/")));
  assert.equal(entries.length, 1);
  for (const query of ["offline", "#12", "starts again", "closed"]) {
    assert.equal(searchSite(query, entries)[0]?.href, "https://github.com/halloinge/halloinge/issues/12");
  }
});

test("discussions include replies and labels, but a failed reply fetch preserves opening posts", async () => {
  const row = { number: 3, title: "Welcome", comments: 1, body: "[Question](https://example.org)", labels: [{ name: "pairing" }] };
  const replies = await fetchFeed("discussions", async url =>
    Response.json(url.includes("/3/comments") ? [{ body: "See the manual" }] : [row]));
  assert.equal(searchSite("manual", replies.entries)[0].href, "https://github.com/halloinge/halloinge/discussions/3");
  assert.equal(searchSite("pairing", replies.entries).length, 1);
  const partial = await fetchFeed("discussions", async url =>
    url.includes("/3/comments") ? new Response("", { status: 403 }) : Response.json([row]));
  assert.equal(partial.unavailable, true);
  assert.equal(partial.entries[0].text, "Question");
});

test("concurrent searches share one GitHub request and an unavailable source is not an empty success", async () => {
  let calls = 0;
  const read = cachedFeed("issues", async () => { calls++; throw Error("offline"); });
  const result = await Promise.all([read(), read(), read()]);
  assert.equal(calls, 1);
  assert.ok(result.every(item => item.unavailable));
  await read();
  assert.equal(calls, 1);
});
