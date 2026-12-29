import { test } from 'node:test';
import assert from 'node:assert/strict';
const base = process.env.BASE_URL || 'http://127.0.0.1:3100';
const origin = 'https://www.allthingstile.net';

test('preserved pages have canonical URLs, titles and preview exclusions', async () => {
  for (const [path, title] of [
    ['/', 'All Things Tile | Duluth, MN Area Custom Tile Installations'],
    ['/about/', 'About - All Things Tile'],
    ['/contact/', 'Contact - All Things Tile'],
    ['/2017/06/28/wordpress-resources-at-siteground/', 'WordPress Resources at SiteGround - All Things Tile'],
    ['/category/uncategorized/', 'Uncategorized Archives - All Things Tile'],
    ['/author/mhuebsch/', 'mhuebsch, Author at All Things Tile'],
    ['/project/', 'Projects Archive - All Things Tile'],
  ]) {
    const res = await fetch(base + path);
    assert.equal(res.status, 200, path);
    assert.match(res.headers.get('x-robots-tag'), /noindex/);
    const html = await res.text();
    assert.ok(html.includes(`<title>${title}</title>`), path);
    assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`), path);
    assert.match(html, /name="robots" content="noindex, nofollow"/);
    if (['/', '/about/', '/contact/'].includes(path)) {
      const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
      assert.equal(schema['@graph'].find(node => ['WebPage', 'AboutPage', 'ContactPage'].includes(node['@type'])).url, origin + path);
      assert.ok(!JSON.stringify(schema).includes('SearchAction'));
    }
  }
  const missing = await fetch(base + '/definitely-not-a-real-page/');
  assert.equal(missing.status, 404);
});

test('legacy image and numeric links reach specific preserved destinations without loops', async () => {
  for (const [path, target] of [
    ['/all-things-tile/shower-tile/', '/wp-content/uploads/2017/07/Shower-tile.jpg'],
    ['/all-things-tile/', '/'], ['/Default.html', '/'],
    ['/?page_id=71', '/'], ['/?page_id=86', '/about/'], ['/?page_id=102', '/contact/'],
    ['/?p=1', '/2017/06/28/wordpress-resources-at-siteground/'],
  ]) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    assert.equal(new URL(response.url).pathname, target);
    assert.equal(new URL(response.url).search, '');
  }
  for (const path of ['/sitemap_index.xml', '/wp-sitemap.xml']) {
    const res = await fetch(base + path);
    assert.equal(new URL(res.url).pathname, '/sitemap.xml');
    assert.equal(res.status, 200);
    assert.ok(!(await res.text()).includes('<loc>'));
  }
});
