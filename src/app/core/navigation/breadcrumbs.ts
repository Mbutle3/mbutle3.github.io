export interface Breadcrumb {
  label: string;
  path: string;
}

export function buildBreadcrumbs(
  url: string,
  labels: Readonly<Record<string, string>>,
): Breadcrumb[] {
  const path = url.split('?')[0]?.split('#')[0] ?? '/';
  const segments = path.split('/').filter((segment) => segment.length > 0);
  if (segments.length < 2) return [];

  const crumbs: Breadcrumb[] = [{ label: 'Home', path: '/' }];
  let current = '';
  for (const segment of segments) {
    current += `/${segment}`;
    crumbs.push({
      label: labels[segment] ?? decodeURIComponent(segment),
      path: current,
    });
  }
  return crumbs;
}
