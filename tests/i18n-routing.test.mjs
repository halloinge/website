import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { localizedHref, languageFromPath, opensInNewTab } from '../lib/i18n-routing.ts';
import { docsOrigin, websiteOrigin } from '../lib/docs-routing.ts';

test('new tabs follow web origins, including sibling domains and links back from docs', () => {
  for (const href of ['https://web.halloinge.com/', '//designsystem.halloinge.com/#Logo', 'https://github.com/halloinge/halloinge', 'http://localhost:3203']) {
    assert.equal(opensInNewTab(href), true, href);
  }
  for (const href of ['#top', '/apps', '/docs-example', '/api/downloads/usb', 'mailto:help@example.com', 'tel:123', websiteOrigin + '/hilfe']) {
    assert.equal(opensInNewTab(href), false, href);
  }
  assert.equal(opensInNewTab(websiteOrigin + '/hilfe', docsOrigin), true);
  assert.equal(opensInNewTab(docsOrigin + '/api', docsOrigin), false);
  assert.equal(opensInNewTab('/technical/relay', docsOrigin), false);
});

test('docs and design guide links open separately, but relocated help stays on the website', () => {
  for (const language of ['en', 'de']) {
    assert.equal(opensInNewTab(localizedHref('/docs/technical/relay', language)), true);
    assert.equal(opensInNewTab(localizedHref('/designsystem#logo', language)), true);
    assert.equal(opensInNewTab(localizedHref('/docs/guides/family-setup', language)), false);
    assert.equal(opensInNewTab(localizedHref('/docs#fragen', language)), false);
  }
  assert.equal(opensInNewTab('/docs'), true);
});

test('English is the default and German uses a complete /de segment', () => {
  assert.equal(languageFromPath('/'), 'en');
  assert.equal(languageFromPath('/installation/windows'), 'en');
  assert.equal(languageFromPath('/de/installation/windows'), 'de');
  assert.equal(languageFromPath('/devices'), 'en');
});

test('switching languages round-trips the page, query and anchor', () => {
  const source = '/installation/dokploy?mode=own&return=%2Fdocs#docker';
  const german = localizedHref(source, 'de');
  assert.equal(german, '/de' + source);
  assert.equal(localizedHref(german, 'de'), german);
  assert.equal(localizedHref(german, 'en'), source);
  assert.equal(localizedHref('/en/funktionen?bereich=2#apps', 'de'), '/de/funktionen?bereich=2#apps');
  assert.equal(localizedHref('/?suche=radio#top', 'de'), '/de?suche=radio#top');
  assert.equal(localizedHref('/de', 'en'), '/');
});

test('the website links directly to the English docs on their own host', () => {
  for (const language of ['en', 'de']) {
    assert.equal(localizedHref('/docs', language), 'https://docs.halloinge.com/');
    assert.equal(localizedHref('/de/docs/api', language), 'https://docs.halloinge.com/api');
    assert.equal(localizedHref('/docs/technical/relay?mode=a#setup', language),
      'https://docs.halloinge.com/technical/relay?mode=a#setup');
  }
  assert.equal(localizedHref('/docs-example', 'de'), '/de/docs-example');
});

test('previous everyday guides and FAQ links resolve on the localized website', () => {
  assert.equal(localizedHref('/docs#fragen', 'de'), '/de/hilfe#fragen');
  assert.equal(localizedHref('/docs?from=old#can-i-connect-a-medication-dispenser', 'en'), '/hilfe?from=old#puck');
  assert.equal(localizedHref('/en/docs/guides/family-setup?mode=a#pairing', 'de'), '/de/hilfe/family-setup?mode=a#pairing');
  assert.equal(localizedHref('/docs/getting-started', 'en'), '/hilfe/getting-started');
  assert.equal(localizedHref('/docs#betrieb', 'de'), 'https://docs.halloinge.com/#betrieb');
});

test('downloads, APIs and external links remain reachable', () => {
  for (const url of ['/installation/omat-docker-konfiguration.zip', '/api/search?q=radio', '/devices/tablet.png', 'https://example.com/de', '//example.com/path', '#setup', 'mailto:help@example.com']) {
    assert.equal(localizedHref(url, 'de'), url);
  }
});

test('translation dictionaries retain matching interpolation and rich text slots', () => {
  const de = JSON.parse(readFileSync(new URL('../locales/de.json', import.meta.url)));
  const en = JSON.parse(readFileSync(new URL('../locales/en.json', import.meta.url)));
  assert.deepEqual(Object.keys(de).sort(), Object.keys(en).sort());
  const slots = value => [...value.matchAll(/{{[^}]+}}|<\/?part\d+>/g)].map(match => match[0]).sort();
  for (const key of Object.keys(de)) {
    assert.ok(en[key].trim(), `Missing English translation: ${key}`);
    assert.deepEqual(slots(de[key]), slots(en[key]), `Changed interpolation: ${key}`);
  }
});
