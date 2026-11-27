export function renderMarkdown(source: string): string {
  const lines = source.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  const html: string[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index] ?? '';
    if (line.startsWith('```')) {
      const code: string[] = [];
      index += 1;
      while (index < lines.length && !(lines[index] ?? '').startsWith('```')) {
        code.push(lines[index] ?? '');
        index += 1;
      }
      if (index < lines.length) index += 1;
      html.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`);
      continue;
    }
    if (line.trim() === '') {
      index += 1;
      continue;
    }
    const heading = /^(#{1,6})\s+(.+)$/.exec(line);
    if (heading?.[1] && heading[2]) {
      const level = headingLevel(heading[1].length);
      html.push(`<h${level}>${inline(heading[2].trim())}</h${level}>`);
      index += 1;
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^[-*]\s+/.test(lines[index] ?? '')) {
        items.push(`<li>${inline((lines[index] ?? '').replace(/^[-*]\s+/, ''))}</li>`);
        index += 1;
      }
      html.push(`<ul>${items.join('')}</ul>`);
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\d+\.\s+/.test(lines[index] ?? '')) {
        items.push(`<li>${inline((lines[index] ?? '').replace(/^\d+\.\s+/, ''))}</li>`);
        index += 1;
      }
      html.push(`<ol>${items.join('')}</ol>`);
      continue;
    }
    const paragraph: string[] = [];
    while (index < lines.length && (lines[index] ?? '').trim() !== '' && !isBlockStart(lines[index] ?? '')) {
      paragraph.push((lines[index] ?? '').trim());
      index += 1;
    }
    html.push(`<p>${inline(paragraph.join(' '))}</p>`);
  }

  return html.join('');
}

function headingLevel(hashes: number): 2 | 3 | 4 {
  if (hashes <= 2) return 2;
  if (hashes === 3) return 3;
  return 4;
}

function isBlockStart(line: string): boolean {
  return /^(#{1,6}\s+|[-*]\s+|\d+\.\s+|```)/.test(line);
}

function inline(source: string): string {
  let html = '';
  let index = 0;
  while (index < source.length) {
    const rest = source.slice(index);
    const image = /^!\[([^\]]*)\]\(([^)\s]+)\)/.exec(rest);
    if (image?.[2] !== undefined) {
      const url = safeUrl(image[2]);
      const alt = escapeHtml(image[1] ?? '');
      html += url
        ? `<img src="${escapeHtml(url)}" alt="${alt}" loading="lazy" decoding="async">`
        : alt;
      index += image[0].length;
      continue;
    }
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)/.exec(rest);
    if (link?.[1] && link[2]) {
      const url = safeUrl(link[2]);
      html += url
        ? `<a href="${escapeHtml(url)}"${externalRel(url)}>${escapeHtml(link[1])}</a>`
        : escapeHtml(link[1]);
      index += link[0].length;
      continue;
    }
    const code = /^`([^`]+)`/.exec(rest);
    if (code?.[1]) {
      html += `<code>${escapeHtml(code[1])}</code>`;
      index += code[0].length;
      continue;
    }
    const strong = /^\*\*([^*]+)\*\*/.exec(rest);
    if (strong?.[1]) {
      html += `<strong>${escapeHtml(strong[1])}</strong>`;
      index += strong[0].length;
      continue;
    }
    const emphasis = /^\*([^*]+)\*/.exec(rest);
    if (emphasis?.[1]) {
      html += `<em>${escapeHtml(emphasis[1])}</em>`;
      index += emphasis[0].length;
      continue;
    }
    html += escapeHtml(rest[0] ?? '');
    index += 1;
  }
  return html;
}

function externalRel(url: string): string {
  if (url.startsWith('/')) return '';
  return ' rel="noopener noreferrer"';
}

function safeUrl(url: string): string | null {
  const trimmed = url.trim();
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:') {
      return trimmed;
    }
  } catch {
    return null;
  }
  return null;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
