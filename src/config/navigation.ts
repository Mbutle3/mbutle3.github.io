import navigationData from './navigation.json';

export interface NavItem {
  path: string;
  label: string;
  title: string;
  description: string;
  primary: boolean;
}

export const navigation: readonly NavItem[] = navigationData;

export const primaryNavigation = navigation.filter((item) => item.primary);

export const segmentLabels: Readonly<Record<string, string>> = Object.fromEntries(
  navigation.filter((item) => item.path !== '/').map((item) => [item.path.slice(1), item.label]),
);
