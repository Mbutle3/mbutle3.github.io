import { projectBySlug, prerenderParamsFor } from './project-route';

describe('project routes', () => {
  it('prerenders one path per published slug', () => {
    expect(prerenderParamsFor([{ slug: 'alpha' }, { slug: 'beta' }])).toEqual([
      { slug: 'alpha' },
      { slug: 'beta' },
    ]);
    expect(prerenderParamsFor([])).toEqual([]);
  });

  it('does not invent a page for an unknown slug', () => {
    expect(projectBySlug('not-published')).toBeUndefined();
    expect(projectBySlug(null)).toBeUndefined();
  });
});
