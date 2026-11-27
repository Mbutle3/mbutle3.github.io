import { contentPath, contentRoutes } from './indexing';

describe('contentPath', () => {
  it('builds a path only for a collection with a deployed route', () => {
    expect(contentPath('projects', 'alpha')).toBe('/projects/alpha');
    expect(contentPath('articles', 'alpha')).toBeNull();
    expect(contentPath('notes', 'alpha')).toBeNull();
    expect(contentPath('experiments', 'alpha')).toBeNull();
    expect(contentRoutes.map((route) => route.collection)).toEqual(['projects']);
  });
});
