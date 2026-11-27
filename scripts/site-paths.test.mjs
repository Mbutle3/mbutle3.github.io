import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { htmlFileForPath, indexableContentPaths, pathsFromSitemap, renderSitemap } from './site-paths.mjs';

test('maps site paths to prerendered HTML files', () => {
  assert.equal(htmlFileForPath('/'), 'index.html');
  assert.equal(htmlFileForPath('/about'), 'about/index.html');
  assert.equal(htmlFileForPath('/projects/local-case-study/'), 'projects/local-case-study/index.html');
});

test('indexes only collections that have deployed routes', () => {
  const indexing = JSON.parse(readFileSync(new URL('../src/config/indexing.json', import.meta.url), 'utf8'));
  const loaded = {
    projects: [{ slug: 'alpha' }],
    articles: [{ slug: 'binary-search' }],
    notes: [{ slug: 'midpoint' }],
    experiments: [{ slug: 'token-bucket' }],
  };
  assert.deepEqual(indexableContentPaths(loaded, indexing.routes), ['/projects/alpha']);
  assert.equal(
    indexing.routes.some((route) => route.collection !== 'projects'),
    false,
  );
});

test('round-trips sitemap locations for the configured origin', () => {
  const site = JSON.parse(readFileSync(new URL('../src/config/site.json', import.meta.url), 'utf8'));
  const xml = renderSitemap(site.url, ['/', '/about', '/projects/alpha']);
  assert.deepEqual(pathsFromSitemap(xml, site.url), ['/', '/about', '/projects/alpha']);
});
