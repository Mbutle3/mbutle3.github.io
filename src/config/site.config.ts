import siteData from './site.json';

export interface SiteLocation {
  locality: string;
  region: string;
  country: string;
}

export interface Headshot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface SiteConfig {
  name: string;
  fullName: string;
  role: string;
  headline: string;
  focus: string;
  lead: string;
  tagline: string;
  secondaryTagline: string;
  siteName: string;
  description: string;
  url: string;
  repository: string;
  introduction: string;
  location: SiteLocation;
  github: string;
  linkedin: string | null;
  email: string | null;
  resumePdf: string | null;
  resumeSite: string | null;
  headshot: Headshot | null;
}

export const site: SiteConfig = siteData;

export const themeStorageKey = 'engineering-lab-theme';

export function formatLocation(location: SiteLocation): string {
  return [location.locality, location.region, location.country].filter((part) => part.length > 0).join(', ');
}
