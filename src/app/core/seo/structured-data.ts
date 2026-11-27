import { publicIdentity } from '../../../config/profile-identity';
import { site } from '../../../config/site.config';
import { projects } from '../../../content/registry';

export function structuredData(): readonly Record<string, unknown>[] {
  const sameAs = [site.github, site.linkedin].filter((value): value is string => typeof value === 'string');

  const person: Record<string, unknown> = {
    '@type': 'Person',
    name: site.name,
    alternateName: site.fullName,
    jobTitle: site.role,
    url: `${site.url}/`,
    homeLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: site.location.locality,
        addressRegion: site.location.region,
        addressCountry: site.location.country,
      },
    },
    sameAs,
  };

  person['worksFor'] = {
    '@type': 'Organization',
    name: publicIdentity.employer,
  };
  person['alumniOf'] = {
    '@type': 'CollegeOrUniversity',
    name: publicIdentity.school,
    address: publicIdentity.schoolLocation,
  };
  if (publicIdentity.credentials.length > 0) {
    person['hasCredential'] = publicIdentity.credentials.map((credential) => {
      const record: Record<string, unknown> = {
        '@type': 'EducationalOccupationalCredential',
        name: credential.name,
        credentialCategory: 'certification',
        recognizedBy: {
          '@type': 'Organization',
          name: credential.issuer,
        },
      };
      if (credential.url) record['url'] = credential.url;
      if (credential.year) record['dateCreated'] = credential.year;
      if (credential.expires) record['expires'] = credential.expires;
      return record;
    });
  }
  if (site.email) person['email'] = site.email;
  if (site.headshot) person['image'] = absoluteAsset(site.headshot.src);

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: site.siteName,
      url: `${site.url}/`,
      description: site.description,
      author: { '@type': 'Person', name: site.name, url: `${site.url}/` },
    },
    {
      '@context': 'https://schema.org',
      ...person,
    },
    ...softwareApplications(),
  ];
}

function softwareApplications(): Record<string, unknown>[] {
  return projects
    .filter((project) => typeof project.demo === 'string')
    .map((project) => ({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: project.title,
      description: project.description,
      url: project.demo,
      applicationCategory: project.category ?? 'SoftwareApplication',
      author: { '@type': 'Person', name: site.name, url: `${site.url}/` },
    }));
}

export function absoluteAsset(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const relative = path.startsWith('/') ? path : `/${path}`;
  return `${site.url}${relative}`;
}
