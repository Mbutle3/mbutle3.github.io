import { navigation } from '../config/navigation';
import { routes } from './app.routes';

describe('routes', () => {
  it('registers every page from the navigation config', () => {
    const children = routes[0]?.children ?? [];
    const registered = new Set(children.map((route) => (route.path === '' ? '/' : `/${route.path}`)));
    for (const item of navigation) {
      expect(registered.has(item.path)).toBe(true);
    }
    expect(registered.has('/projects/:slug')).toBe(true);
  });
});
