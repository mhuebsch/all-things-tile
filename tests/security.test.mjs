import { test } from 'node:test';
import assert from 'node:assert/strict';
import { verifyHuman } from '../src/lib/turnstile.ts';

test('human verification fails closed and validates both hostname and action', async () => {
  const originalFetch = globalThis.fetch;
  const saved = { site: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY, secret: process.env.TURNSTILE_SECRET_KEY };
  let calls = 0;
  let result = { success: true, hostname: 'preview.example.com', action: 'contact' };
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY = 'fixture-site';
  process.env.TURNSTILE_SECRET_KEY = 'fixture-secret';
  globalThis.fetch = async (url, options) => {
    calls++;
    assert.equal(url, 'https://challenges.cloudflare.com/turnstile/v0/siteverify');
    assert.equal(options.cache, 'no-store');
    assert.equal(JSON.parse(options.body).secret, 'fixture-secret');
    return Response.json(result);
  };
  try {
    assert.equal(await verifyHuman('', 'preview.example.com'), false);
    assert.equal(await verifyHuman('x'.repeat(2049), 'preview.example.com'), false);
    assert.equal(calls, 0);
    assert.equal(await verifyHuman('fixture-token', 'preview.example.com'), true);
    assert.equal(await verifyHuman('fixture-token', 'wrong.example.com'), false);
    result = { ...result, action: 'other-form' };
    assert.equal(await verifyHuman('fixture-token', 'preview.example.com'), false);
    result = { success: false, 'error-codes': ['timeout-or-duplicate'] };
    assert.equal(await verifyHuman('expired-token', 'preview.example.com'), false);
    globalThis.fetch = async () => { throw new Error('offline'); };
    assert.equal(await verifyHuman('fixture-token', 'preview.example.com'), false);
    delete process.env.TURNSTILE_SECRET_KEY;
    assert.equal(await verifyHuman('fixture-token', 'preview.example.com'), false);
  } finally {
    globalThis.fetch = originalFetch;
    for (const [name, value] of [['NEXT_PUBLIC_TURNSTILE_SITE_KEY', saved.site], ['TURNSTILE_SECRET_KEY', saved.secret]]) {
      if (value === undefined) delete process.env[name]; else process.env[name] = value;
    }
  }
});

test('preview indexing cannot be enabled by the launch switch alone', async () => {
  process.env.SITE_INDEXING_ENABLED = 'true';
  process.env.VERCEL_ENV = 'preview';
  const preview = await import('../src/lib/seo.ts?preview');
  assert.equal(preview.indexingEnabled, false);
  process.env.VERCEL_ENV = 'production';
  const production = await import('../src/lib/seo.ts?production');
  assert.equal(production.indexingEnabled, true);
  assert.equal(production.pageMetadata('Contact', '/contact/').alternates.canonical, 'https://www.allthingstile.net/contact/');
  delete process.env.SITE_INDEXING_ENABLED;
  delete process.env.VERCEL_ENV;
});
