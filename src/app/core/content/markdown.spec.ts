import { renderMarkdown } from './markdown';

describe('renderMarkdown', () => {
  it('renders headings, lists, and fenced code', () => {
    const html = renderMarkdown(['## Problem', '', '- First', '- Second', '', '```', '<tag>', '```'].join('\n'));
    expect(html).toContain('<h2>Problem</h2>');
    expect(html).toContain('<ul><li>First</li><li>Second</li></ul>');
    expect(html).toContain('<pre><code>&lt;tag&gt;</code></pre>');
  });

  it('escapes raw html and rejects unsafe urls', () => {
    expect(renderMarkdown('Hello <script>alert(1)</script>')).toBe(
      '<p>Hello &lt;script&gt;alert(1)&lt;/script&gt;</p>',
    );
    expect(renderMarkdown('[x](javascript:alert(1))')).not.toContain('javascript:');
    expect(renderMarkdown('![x](javascript:alert(1))')).not.toContain('javascript:');
  });

  it('keeps safe links and image alt text', () => {
    expect(renderMarkdown('[Docs](https://example.com/a)')).toContain('rel="noopener noreferrer"');
    expect(renderMarkdown('[Home](/about)')).not.toContain('noopener');
    const image = renderMarkdown('![Diagram of the fixture boundary](/images/fixtures/local-case-study.svg)');
    expect(image).toContain('src="/images/fixtures/local-case-study.svg"');
    expect(image).toContain('alt="Diagram of the fixture boundary"');
    expect(image).toContain('loading="lazy"');
  });
});
