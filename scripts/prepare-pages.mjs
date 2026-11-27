import { copyFileSync, existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const browser = join('dist', 'engineering-lab', 'browser');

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
writeFileSync(join(browser, '.nojekyll'), '');

const home = readRequired(index);
if (!home.includes('Michael Butler')) {
  console.error('Prerendered home page is missing the site name.');
  process.exit(1);
}

const about = join(browser, 'about', 'index.html');
if (!existsSync(about)) {
  console.error('Expected a prerendered about/index.html page.');
  console.error(listHtml(browser).join('\n'));
  process.exit(1);
}

for (const file of ['robots.txt', 'sitemap.xml', 'favicon.svg']) {
  if (!existsSync(join(browser, file))) {
    console.error(`Missing ${file} in the static output.`);
    process.exit(1);
  }
}

console.log(`GitHub Pages artifact ready at ${browser}.`);
console.log(`404 fallback copied from ${fallback.endsWith('index.csr.html') ? 'index.csr.html' : 'index.html'}.`);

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
