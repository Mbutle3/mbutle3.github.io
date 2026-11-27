export function indexableContentPaths(loaded, routes) {
  const paths = [];
  for (const route of routes) {
    const documents = loaded[route.collection] ?? [];
    for (const document of documents) {
      paths.push(`${route.prefix}/${document.slug}`);
    }
  }
  return paths;
}

export function htmlFileForPath(urlPath) {
  const trimmed = urlPath.split('?')[0]?.split('#')[0]?.replace(/\/+$/, '') || '/';
  if (trimmed === '/') return 'index.html';
  return `${trimmed.replace(/^\//, '')}/index.html`;
}

export function pathsFromSitemap(xml, origin) {
  const paths = [];
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const loc = match[1];
    if (!loc?.startsWith(origin)) {
      throw new Error(`Sitemap location is outside ${origin}: ${loc}`);
    }
    const path = loc.slice(origin.length) || '/';
    paths.push(path.startsWith('/') ? path : `/${path}`);
  }
  return paths;
}

export function renderSitemap(origin, paths) {
  const locs = paths
    .map((path) => `  <url><loc>${escapeXml(`${origin}${path === '/' ? '/' : path}`)}</loc></url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${locs}
</urlset>
`;
}

function escapeXml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}
