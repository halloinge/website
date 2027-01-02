import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { get } from 'node:http';
import { test } from 'node:test';

// Use the local server with the same Host headers as the reverse proxy.
const port = Number(process.env.PORT || 3000);
const host = 'docs.halloinge.com';

function request(path, hostname = host) {
  return new Promise((resolve, reject) => {
    get({ hostname: '127.0.0.1', port, path, headers: { Host: hostname } }, response => {
      let body = '';
      response.setEncoding('utf8');
      response.on('data', chunk => { body += chunk; });
      response.on('error', reject);
      response.on('end', () => resolve({ status: response.statusCode, headers: response.headers, body }));
    }).on('error', reject);
  });
}

test('legacy links redirect directly to the correct guide and retain the query', async () => {
  for (const [from, to] of [
    ['/docs', '/'],
    ['/de/docs/api/companion', '/api/companion'],
    ['/en/docs/technical/relay?mode=qr', '/technical/relay?mode=qr'],
  ]) {
    const { status, headers } = await request(from, 'halloinge.com');
    assert.equal(status, 308, from);
    assert.equal(headers.location, 'https://' + host + to);
  }
  const duplicate = await request('/docs/technical/architecture');
  assert.equal(duplicate.headers.location, 'https://' + host + '/technical/architecture');
});

test('the product website stays on the main host in both languages', async () => {
  for (const path of ['/', '/de']) {
    const { status, body } = await request(path, 'halloinge.com');
    assert.equal(status, 200);
    assert.ok(body.includes(`href="https://${host}/"`));
    assert.ok(!body.includes('class="omat-docs"'));
  }
});

test('links between the website, docs and external services have one arrow and open safely in a new tab', async () => {
  for (const [domain, path, target] of [
    ['halloinge.com', '/de/betrieb', 'https://docs.halloinge.com/'],
    ['halloinge.com', '/de/hilfe/family-setup', 'https://web.halloinge.com/android/'],
    ['halloinge.com', '/designsystem', 'https://designsystem.halloinge.com/#Logo'],
    [host, '/technical/architecture', 'https://web.halloinge.com/'],
    [host, '/', 'https://halloinge.com/hilfe'],
  ]) {
    const { body, status } = await request(path, domain);
    assert.equal(status, 200);
    const links = [...body.matchAll(/<a\b[^>]*>.*?<\/a>/gs)]
      .map(match => match[0]).filter(link => link.includes(`href="${target}"`));
    assert.ok(links.length, `${domain}${path} → ${target}`);
    for (const link of links) {
      assert.match(link, /target="_blank"/);
      assert.match(link, /rel="[^"]*\bnoopener\b/);
      assert.match(link, /rel="[^"]*\bnoreferrer\b/);
      assert.equal(link.match(/external-link-icon/g)?.length, 1, target);
      assert.doesNotMatch(link, /↗/);
    }
  }
});

test('docs host serves every MDX page at its canonical path', async () => {
  const files = readdirSync(new URL('../content/docs/', import.meta.url), { recursive: true });
  for (const file of files.filter(path => path.endsWith('.mdx'))) {
    const path = ('/' + file).replace(/(\/index)?\.mdx$/, '') || '/';
    const { status, body } = await request(path);
    assert.equal(status, 200, path);
    const canonical = body.match(/rel="canonical" href="([^"]+)"/)?.[1];
    const sidebar = body.match(/<aside id="nd-sidebar"[^>]*>([\s\S]*?)<\/aside>/)?.[1];
    assert.ok(sidebar, path);
    const active = sidebar.match(/<a [^>]*data-active="true"[^>]*>/g) ?? [];
    assert.equal(active.length, 1, path);
    assert.ok(active[0].includes(`href="${path}"`), path);
    const expanded = [...sidebar.matchAll(/<button [^>]*aria-expanded="true"[^>]*>([\s\S]*?)<\/button>/g)]
      .map(match => match[1].replace(/<[^>]+>/g, ''));
    if (path === '/api/companion/post-devices-pair') {
      assert.deepEqual(expanded, ['API reference', 'Companion API', 'Devices', 'Pairing &amp; keys']);
      assert.ok(sidebar.includes('data-method="POST"'));
    }
    if (path === '/') {
      assert.deepEqual(expanded, []);
      for (const section of ['Get started', 'Build an app', 'Integrate', 'API reference', 'Self-host']) {
        assert.ok(sidebar.includes(section), section);
      }
      assert.ok(body.includes('id="betrieb"'));
      assert.ok(body.includes('Developer docs'));
      const diagram = body.match(/<figure [^>]*aria-label="Hallo Inge architecture"[^>]*>([\s\S]*?)<\/figure>/)?.[1];
      assert.ok(diagram, 'Expected the device architecture on the homepage');
      for (const label of ['Device app', 'Companion UI', 'Companion API', 'MongoDB', 'Relay', 'Phone browser', 'Remote access', 'Local network', 'Hosted API']) {
        assert.ok(diagram.includes(label), label);
      }
      assert.ok(diagram.includes('href="/technical/relay"'));
      assert.ok(diagram.includes('href="/technical/architecture#remote-access"'));
      assert.ok(body.includes('localhost:3204/healthz'));
      assert.doesNotMatch(body, /Everyday guides|Family setup|Frequently asked questions/);
    }
    if (path === '/api/yolo' || path === '/technical/development') {
      assert.ok(body.includes('YOLO will soon move to legacy status'), path);
    }
    if (path === '/api/yolo') {
      assert.ok(sidebar.includes('Legacy soon'));
      assert.ok(body.includes('href="/api/device-app#ai-and-media"'));
    }
    if (path === '/technical/architecture') {
      for (const section of ['remote-access', 'local-network', 'hosted-api', 'services']) {
        assert.ok(body.includes(`id="${section}"`), section);
      }
    }
    assert.ok(canonical, path);
    assert.equal(new URL(canonical).href, `https://${host}${path}`, path);
    assert.doesNotMatch(body, /href="\/docs(?:\/|#|")/, path);
  }
});

test('the documentation search, logo and OpenAPI snapshot bypass the page rewrite', async () => {
  const results = await request('/api/search?query=relay');
  assert.ok(JSON.parse(results.body).some(item => item.url === '/technical/relay'));
  const icon = await request('/icon.svg');
  assert.match(icon.headers['content-type'], /image\/svg/);
  const schema = await request('/openapi/companion.json');
  assert.ok(JSON.parse(schema.body).paths);
});
test('local redirects leave the docs host instead of looping on the same origin', async () => {
  const { headers } = await request('/de/docs/guides/family-setup?abc=1', 'docs.localhost:' + port);
  const target = new URL(headers.location, 'http://docs.localhost:' + port);
  assert.equal(target.host, 'www.localhost:' + port);
  assert.equal(target.pathname + target.search, '/de/hilfe/family-setup?abc=1');
  assert.equal((await request(target.pathname + target.search, target.host)).status, 200);
});

test('everyday guides are available in both website languages and old addresses redirect', async () => {
  for (const slug of ['getting-started', 'family-setup', 'troubleshooting', 'puck-medication']) {
    const old = slug === 'getting-started' ? '/' + slug : '/guides/' + slug;
    for (const [domain, from, prefix] of [
      [host, old, ''],
      ['halloinge.com', '/docs' + old, ''],
      ['halloinge.com', '/de/docs' + old, '/de'],
    ]) {
      const { status, headers } = await request(from + '?from=docs', domain);
      assert.equal(status, 308, from);
      assert.equal(headers.location, 'https://halloinge.com' + prefix + '/hilfe/' + slug + '?from=docs');
    }
    let englishSections;
    for (const prefix of ['', '/de']) {
      const path = prefix + '/hilfe/' + slug;
      const { status, body } = await request(path, 'halloinge.com');
      assert.equal(status, 200, path);
      assert.ok(body.includes(`rel="canonical" href="https://halloinge.com${path}"`), path);
      assert.ok(body.includes('id="main-content"'));
      assert.ok(!body.includes('class="omat-docs"'));
      const sections = Array.from(body.matchAll(/<h[23] [^>]*id="([^"]+)"/g), match => match[1]);
      assert.ok(sections.length > 0, path);
      if (prefix === '') englishSections = sections;
      else assert.deepEqual(sections, englishSections, path);
      if (slug === 'getting-started') assert.ok(body.includes('id="connect-the-companion-app"'));
      if (slug === 'puck-medication') assert.ok(body.includes('id="troubleshooting"'));
    }
  }
  const { body } = await request('/api/search?query=family');
  assert.ok(JSON.parse(body).every(item => !/^\/(guides|getting-started)/.test(item.url)));
});
