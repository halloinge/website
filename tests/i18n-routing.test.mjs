import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { localizedHref, languageFromPath } from '../lib/i18n-routing.ts';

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

test('documentation, downloads, APIs and external links remain reachable', () => {
  for (const url of ['/docs/guides/family-setup#pairing', '/installation/omat-docker-konfiguration.zip', '/api/search?q=radio', '/devices/tablet.png', 'https://example.com/de', '//example.com/path', '#setup', 'mailto:help@example.com']) {
    assert.equal(localizedHref(url, 'de'), url);
  }
  assert.equal(localizedHref('/de/docs/api', 'de'), '/docs/api');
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
