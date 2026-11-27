import { profileLinks } from './profile-links';

describe('profileLinks', () => {
  it('omits linkedin and email until they are set', () => {
    expect(
      profileLinks({
        github: 'https://github.com/Mbutle3',
        linkedin: null,
        email: null,
      }).map((link) => link.label),
    ).toEqual(['GitHub']);
  });

  it('includes a mailto link when an email is configured', () => {
    const email = profileLinks({
      github: 'https://github.com/Mbutle3',
      linkedin: 'https://www.linkedin.com/in/example',
      email: 'me@example.com',
    }).find((link) => link.label === 'Email');
    expect(email).toEqual({
      label: 'Email',
      href: 'mailto:me@example.com',
      text: 'me@example.com',
      rel: null,
    });
  });
});
