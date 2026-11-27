import { site } from '../../../config/site.config';
import { structuredData } from './structured-data';

describe('structuredData', () => {
  const payload = JSON.stringify(structuredData());

  it('describes the person and the site with the production origin', () => {
    expect(payload).toContain('"@type":"Person"');
    expect(payload).toContain('"@type":"WebSite"');
    expect(payload).toContain(site.fullName);
    expect(payload).toContain(site.name);
    expect(payload).toContain('Wells Fargo');
    expect(payload).toContain('North Carolina Agricultural and Technical State University');
    expect(payload).toContain('AZ-900');
    expect(payload).toContain('https://mbutle3.github.io/');
    expect(payload).toContain('https://github.com/Mbutle3');
    expect(payload).toContain('https://www.linkedin.com/in/mbutle3/');
    expect(payload).toContain('Constantime');
    expect(payload).toContain('https://constantime.net/');
    expect(payload).toContain('Charlotte');
  });

  it('omits private details that are not published', () => {
    expect(payload).toContain(site.email ?? '');
    expect(payload).not.toContain('telephone');
    expect(payload).not.toContain('streetAddress');
    expect(payload.toLowerCase()).not.toContain('gpa');
  });
});