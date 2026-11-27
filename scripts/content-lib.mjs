import { readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';
import schema from '../src/content/schema.json' with { type: 'json' };

export const articleCategories = schema.articleCategories;
export const experimentCategories = schema.experimentCategories;
export const projectCategories = schema.projectCategories;
export const projectStatuses = schema.projectStatuses;
export const experimentStatuses = schema.experimentStatuses;

const fields = {
  articles: ['title', 'description', 'category', 'tags', 'published', 'updated', 'slug'],
  notes: ['title', 'description', 'topic', 'tags', 'slug'],
  projects: [
    'title',
    'description',
    'status',
    'category',
    'stack',
    'repository',
    'demo',
    'featured',
    'cover',
    'coverAlt',
    'slug',
  ],
  experiments: ['title', 'description', 'category', 'status', 'related', 'slug', 'simulation'],
};

export function splitFrontmatter(source) {
  const text = source.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  if (!text.startsWith('---')) {
    return { error: 'Missing opening frontmatter (---).' };
  }
  const end = text.indexOf('\n---', 3);
  if (end === -1) {
    return { error: 'Missing closing frontmatter (---).' };
  }
  const closing = text.slice(end + 1, end + 4);
  if (closing !== '---') {
    return { error: 'Missing closing frontmatter (---).' };
  }
  const after = text.slice(end + 4);
  if (after.length > 0 && !after.startsWith('\n') && !after.startsWith('\r')) {
    return { error: 'Closing frontmatter must be on its own line.' };
  }
  return {
    block: text.slice(3, end).replace(/^\r?\n/, ''),
    body: after.replace(/^\r?\n/, '').trim(),
  };
}

export function parseFrontmatter(block) {
  const data = {};
  const lines = block.split(/\r?\n/);
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    if (line.trim() === '') {
      index += 1;
      continue;
    }
    const match = /^([A-Za-z][A-Za-z0-9_-]*):\s*(.*)$/.exec(line);
    if (!match) {
      return { error: `Cannot parse frontmatter line: ${line}` };
    }
    const key = match[1];
    const rawValue = match[2];
    if (rawValue === '') {
      const items = [];
      index += 1;
      while (index < lines.length && /^\s+-\s+/.test(lines[index])) {
        items.push(unquote(lines[index].replace(/^\s+-\s+/, '').trim()));
        index += 1;
      }
      data[key] = items;
      continue;
    }
    data[key] = coerce(unquote(rawValue.trim()));
    index += 1;
  }

  return { data };
}

function unquote(value) {
  if (
    (value.startsWith('"') && value.endsWith('"') && value.length >= 2) ||
    (value.startsWith("'") && value.endsWith("'") && value.length >= 2)
  ) {
    return value.slice(1, -1);
  }
  return value;
}

function coerce(value) {
  if (value === 'true') return true;
  if (value === 'false') return false;
  return value;
}

export function isIsoDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  );
}

export function isSlug(value) {
  return typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

function isHttpUrl(value) {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

function requireText(data, key, errors) {
  const value = data[key];
  if (typeof value !== 'string' || value.trim() === '') {
    errors.push(`${key} is required.`);
    return;
  }
  data[key] = value.trim();
}

function requireStringList(data, key, errors) {
  const value = data[key];
  if (!Array.isArray(value) || value.some((item) => typeof item !== 'string' || item.trim() === '')) {
    errors.push(`${key} must be a list of strings.`);
    return;
  }
  data[key] = value.map((item) => item.trim());
}

export function validateDocument(kind, data, file) {
  const errors = [];
  const allowed = new Set(fields[kind]);
  for (const key of Object.keys(data)) {
    if (!allowed.has(key)) errors.push(`Unknown field "${key}".`);
  }

  requireText(data, 'title', errors);
  requireText(data, 'description', errors);

  const filenameSlug = basename(file, '.md');
  if (!isSlug(filenameSlug)) {
    errors.push(`Filename "${filenameSlug}" is not a valid slug.`);
  }
  if (data.slug !== undefined && data.slug !== filenameSlug) {
    errors.push(`Slug "${data.slug}" does not match filename "${filenameSlug}".`);
  }
  data.slug = filenameSlug;

  if (kind === 'articles') {
    if (!articleCategories.includes(data.category)) {
      errors.push(`category must be one of: ${articleCategories.join(', ')}.`);
    }
    requireStringList(data, 'tags', errors);
    if (!isIsoDate(data.published)) errors.push('published must be a YYYY-MM-DD date.');
    if (data.updated !== undefined && !isIsoDate(data.updated)) {
      errors.push('updated must be a YYYY-MM-DD date.');
    }
    if (isIsoDate(data.published) && isIsoDate(data.updated) && data.updated < data.published) {
      errors.push('updated cannot be earlier than published.');
    }
  }

  if (kind === 'notes') {
    requireText(data, 'topic', errors);
    requireStringList(data, 'tags', errors);
  }

  if (kind === 'projects') {
    if (!projectStatuses.includes(data.status)) {
      errors.push(`status must be one of: ${projectStatuses.join(', ')}.`);
    }
    if (data.category !== undefined && !projectCategories.includes(data.category)) {
      errors.push(`category must be one of: ${projectCategories.join(', ')}.`);
    }
    requireStringList(data, 'stack', errors);
    if (data.repository !== undefined && !isHttpUrl(data.repository)) {
      errors.push('repository must be an http(s) URL.');
    }
    if (data.demo !== undefined && !isHttpUrl(data.demo)) {
      errors.push('demo must be an http(s) URL.');
    }
    if (data.featured !== undefined && typeof data.featured !== 'boolean') {
      errors.push('featured must be true or false.');
    }
    if (data.cover !== undefined && (typeof data.cover !== 'string' || !data.cover.startsWith('/'))) {
      errors.push('cover must be a site path starting with /.');
    }
    if (data.cover !== undefined && (typeof data.coverAlt !== 'string' || data.coverAlt.trim() === '')) {
      errors.push('coverAlt is required when cover is set.');
    }
    if (data.cover === undefined && data.coverAlt !== undefined) {
      errors.push('coverAlt requires cover.');
    }
  }

  if (kind === 'experiments') {
    if (!experimentCategories.includes(data.category)) {
      errors.push(`category must be one of: ${experimentCategories.join(', ')}.`);
    }
    if (!experimentStatuses.includes(data.status)) {
      errors.push(`status must be one of: ${experimentStatuses.join(', ')}.`);
    }
    if (data.simulation !== undefined && data.simulation !== true) {
      errors.push('simulation must be true. Laboratory entries are browser simulations.');
    }
    data.simulation = true;
    if (data.related !== undefined) requireStringList(data, 'related', errors);
  }

  return errors.map((message) => `${file}: ${message}`);
}

export function findDuplicateSlugs(documents) {
  const seen = new Map();
  const errors = [];
  for (const document of documents) {
    const previous = seen.get(document.slug);
    if (previous) {
      errors.push(`Duplicate slug "${document.slug}" in ${previous} and ${document.file}.`);
    } else {
      seen.set(document.slug, document.file);
    }
  }
  return errors;
}

export function readMarkdownTree(directory) {
  const files = [];
  let entries = [];
  try {
    entries = readdirSync(directory);
  } catch (error) {
    if (error && error.code === 'ENOENT') return files;
    throw error;
  }
  for (const entry of entries) {
    const fullPath = join(directory, entry);
    const stats = statSync(fullPath);
    if (stats.isDirectory()) {
      files.push(...readMarkdownTree(fullPath));
    } else if (entry.endsWith('.md')) {
      files.push(fullPath);
    }
  }
  return files.sort();
}

export function loadCollection(directory, kind) {
  const documents = [];
  const errors = [];
  for (const file of readMarkdownTree(directory)) {
    const source = readFileSync(file, 'utf8');
    const split = splitFrontmatter(source);
    if (split.error) {
      errors.push(`${file}: ${split.error}`);
      continue;
    }
    const parsed = parseFrontmatter(split.block);
    if (parsed.error) {
      errors.push(`${file}: ${parsed.error}`);
      continue;
    }
    const documentErrors = validateDocument(kind, parsed.data, file);
    errors.push(...documentErrors);
    if (documentErrors.length === 0) {
      documents.push({ ...parsed.data, body: split.body, file });
    }
  }
  errors.push(...findDuplicateSlugs(documents));
  return { documents, errors };
}

export function publicDocument(document) {
  const copy = { ...document };
  delete copy.file;
  return copy;
}
