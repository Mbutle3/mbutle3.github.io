import siteData from './site.json';

export interface SiteConfig {
  name: string;
  role: string;
  siteName: string;
  description: string;
  url: string;
  repository: string;
  philosophy: string;
  introduction: string;
  github: string;
  linkedin: string | null;
  email: string | null;
  resumePdf: string | null;
}

export const site: SiteConfig = siteData;

export const themeStorageKey = 'engineering-lab-theme';
