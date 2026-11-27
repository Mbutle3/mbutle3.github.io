export interface ProfileLink {
  label: string;
  href: string;
  text: string;
  rel: string | null;
}

export function profileLinks(source: {
  github: string;
  linkedin: string | null;
  email: string | null;
}): ProfileLink[] {
  const links: ProfileLink[] = [
    {
      label: 'GitHub',
      href: source.github,
      text: source.github,
      rel: 'me noopener noreferrer',
    },
  ];
  if (source.linkedin) {
    links.push({
      label: 'LinkedIn',
      href: source.linkedin,
      text: source.linkedin,
      rel: 'me noopener noreferrer',
    });
  }
  if (source.email) {
    links.push({
      label: 'Email',
      href: `mailto:${source.email}`,
      text: source.email,
      rel: null,
    });
  }
  return links;
}
