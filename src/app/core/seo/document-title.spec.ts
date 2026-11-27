import { canonicalUrl, descriptionFromRoute, formatDocumentTitle } from './document-title';

describe('document metadata', () => {
  it('uses the site title on the home page', () => {
    expect(formatDocumentTitle(undefined)).toBe('Michael Butler · Software Engineer');
    expect(formatDocumentTitle('Home')).toBe('Michael Butler · Software Engineer');
    expect(formatDocumentTitle('Lab')).toBe('Lab · Michael Butler');
  });

  it('builds canonical URLs without a query string', () => {
    expect(canonicalUrl('/')).toBe('https://mbutle3.github.io/');
    expect(canonicalUrl('/lab?q=search')).toBe('https://mbutle3.github.io/lab');
  });

  it('prefers the deepest route description', () => {
    const description = descriptionFromRoute({
      data: { description: 'Parent' },
      firstChild: { data: { description: 'Child' }, firstChild: null },
    });
    expect(description).toBe('Child');
  });
});
