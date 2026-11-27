import { copyFileSync, existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import site from '../src/config/site.json' with { type: 'json' };
import { htmlFileForPath, pathsFromSitemap } from './site-paths.mjs';

const browser = join('dist', 'engineering-lab', 'browser');
const fixtureBuild = process.env.INCLUDE_FIXTURES === '1';

if (!existsSync(browser)) {
  console.error(`Static build output was not found at ${browser}.`);
  process.exit(1);
}

const csr = join(browser, 'index.csr.html');
const index = join(browser, 'index.html');
const fallback = existsSync(csr) ? csr : index;

if (!existsSync(fallback)) {
  console.error('The build did not emit index.html or index.csr.html.');
  process.exit(1);
}

copyFileSync(fallback, join(browser, '404.html'));
writeFileSync(join(browser, '.nojekyll'), '\n');

const home = readRequired(index);
if (!home.includes(site.name)) {
  console.error('Prerendered home page is missing the site name.');
  process.exit(1);
}

const about = join(browser, 'about', 'index.html');
if (!existsSync(about)) {
  console.error('Expected a prerendered about/index.html page.');
  console.error(listHtml(browser).join('\n'));
  process.exit(1);
}

for (const file of ['robots.txt', 'sitemap.xml', 'favicon.svg', '404.html', '.nojekyll']) {
  if (!existsSync(join(browser, file))) {
    console.error(`Missing ${file} in the static output.`);
    process.exit(1);
  }
}

const sitemap = readFileSync(join(browser, 'sitemap.xml'), 'utf8');
let paths = [];
try {
  paths = pathsFromSitemap(sitemap, site.url);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}

if (!paths.includes('/')) {
  console.error('Sitemap is missing the home page.');
  process.exit(1);
}

for (const path of paths) {
  const relative = htmlFileForPath(path);
  if (!existsSync(join(browser, relative))) {
    console.error(`Sitemap lists ${path}, but ${relative} was not prerendered.`);
    process.exit(1);
  }
}

const htmlFiles = listHtml(browser);
if (fixtureBuild) {
  const fixturePage = join(browser, 'projects', 'local-case-study', 'index.html');
  const fixtureHtml = readRequired(fixturePage);
  if (
    !fixtureHtml.includes('Local case study fixture') ||
    !fixtureHtml.includes('Problem') ||
    !fixtureHtml.includes('Diagram of the fixture boundary')
  ) {
    console.error('Fixture project route was not prerendered with its case-study body.');
    process.exit(1);
  }
  console.log('Fixture project route prerendered.');
} else if (htmlFiles.some((file) => file.includes('local-case-study'))) {
  console.error('Published output contains the local case-study fixture.');
  process.exit(1);
}

console.log(`GitHub Pages artifact ready at ${browser}.`);
console.log(`${paths.length} sitemap URLs have prerendered HTML.`);
console.log(
  `404 fallback copied from ${fallback.endsWith('index.csr.html') ? 'index.csr.html' : 'index.html'}.`,
);

function readRequired(file) {
  return existsSync(file) ? readFileSync(file, 'utf8') : '';
}

function listHtml(directory, prefix = '') {
  const lines = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) lines.push(...listHtml(join(directory, entry.name), relative));
    else if (entry.name.endsWith('.html')) lines.push(relative);
  }
  return lines;
}
