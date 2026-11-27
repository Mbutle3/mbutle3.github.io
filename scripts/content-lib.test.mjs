import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import {
  articleCategories,
  experimentCategories,
  findDuplicateSlugs,
  isIsoDate,
  isSlug,
  loadCollection,
  parseFrontmatter,
  splitFrontmatter,
  validateDocument,
} from './content-lib.mjs';

const article = `---
title: Binary search
description: "Midpoint calculation and bounds"
category: Algorithms
tags:
  - search
  - complexity
published: 2026-11-27
---
The body.
`;

test('parses frontmatter and body', () => {
  const split = splitFrontmatter(article);
  assert.equal(split.error, undefined);
  const parsed = parseFrontmatter(split.block);
  assert.equal(parsed.data.title, 'Binary search');
  assert.deepEqual(parsed.data.tags, ['search', 'complexity']);
  assert.equal(split.body, 'The body.');
});

test('rejects a missing closing marker', () => {
  const split = splitFrontmatter('---\ntitle: Broken\n');
  assert.match(split.error, /closing frontmatter/);
});

test('accepts a valid article and rejects a bad category', () => {
  const split = splitFrontmatter(article);
  const parsed = parseFrontmatter(split.block);
  const ok = validateDocument('articles', { ...parsed.data }, 'src/content/articles/binary-search.md');
  assert.deepEqual(ok, []);

  const bad = validateDocument(
    'articles',
    { ...parsed.data, category: 'Not a category' },
    'src/content/articles/binary-search.md',
  );
  assert.match(bad.join('\n'), /category must be one of/);
});

test('rejects duplicate slugs', () => {
  const errors = findDuplicateSlugs([
    { slug: 'cache', file: 'a.md' },
    { slug: 'cache', file: 'b.md' },
  ]);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /Duplicate slug "cache"/);
});

test('checks calendar dates and slug shape', () => {
  assert.equal(isIsoDate('2026-02-31'), false);
  assert.equal(isIsoDate('2026-11-27'), true);
  assert.equal(isSlug('lru-cache'), true);
  assert.equal(isSlug('LRU_Cache'), false);
});

test('category lists come from the shared schema', () => {
  const schema = JSON.parse(readFileSync(new URL('../src/content/schema.json', import.meta.url), 'utf8'));
  assert.deepEqual(articleCategories, schema.articleCategories);
  assert.deepEqual(experimentCategories, schema.experimentCategories);
});

test('preserves the markdown body of the local project fixture', () => {
  const directory = fileURLToPath(new URL('../fixtures/content/projects/', import.meta.url));
  const result = loadCollection(directory, 'projects');
  assert.deepEqual(result.errors, []);
  assert.equal(result.documents.length, 1);
  assert.equal(result.documents[0].slug, 'local-case-study');
  assert.match(result.documents[0].body, /## Problem/);
  assert.match(result.documents[0].body, /Diagram of the fixture boundary/);
});

test('published output does not contain the local fixture', () => {
  const manifest = readFileSync(new URL('../src/content/manifest.generated.ts', import.meta.url), 'utf8');
  const sitemap = readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  assert.doesNotMatch(manifest, /local-case-study/);
  assert.doesNotMatch(sitemap, /local-case-study/);
});
