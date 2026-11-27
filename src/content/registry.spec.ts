import { articles, experiments, notes, projects } from './registry';

describe('content registry', () => {
  it('loads generated collections', () => {
    expect(Array.isArray(articles)).toBe(true);
    expect(Array.isArray(notes)).toBe(true);
    expect(Array.isArray(projects)).toBe(true);
    expect(Array.isArray(experiments)).toBe(true);
  });
});
