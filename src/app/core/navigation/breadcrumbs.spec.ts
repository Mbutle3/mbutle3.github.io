import { buildBreadcrumbs } from './breadcrumbs';

const labels = { projects: 'Projects', lab: 'Lab' };

describe('buildBreadcrumbs', () => {
  it('omits breadcrumbs on top-level pages', () => {
    expect(buildBreadcrumbs('/projects', labels)).toEqual([]);
    expect(buildBreadcrumbs('/', labels)).toEqual([]);
  });

  it('includes the home page and a decoded slug', () => {
    expect(buildBreadcrumbs('/projects/token-bucket?x=1', labels)).toEqual([
      { label: 'Home', path: '/' },
      { label: 'Projects', path: '/projects' },
      { label: 'token-bucket', path: '/projects/token-bucket' },
    ]);
  });
});
