import { formatSpan, groupCompetencies, profile } from './profile';

describe('groupCompetencies', () => {
  it('keeps the first-seen group order and the group note', () => {
    const groups = groupCompetencies(profile.competencies);
    expect(groups.map((group) => group.group)).toEqual([
      'Languages in employment',
      'Languages listed on the résumé',
      'Application engineering',
      'Delivery and infrastructure',
      'Also listed on the résumé',
      'Personal products',
    ]);
    expect(groups[0]?.note).toContain('employment');
    expect(groups[3]?.note).toContain('infrastructure');
  });
});

describe('formatSpan', () => {
  it('formats a dated range and leaves undated roles blank', () => {
    expect(formatSpan({ start: '2022', end: null, current: true })).toBe('2022–Present');
    expect(formatSpan({ start: '2020', end: '2022' })).toBe('2020–2022');
    expect(formatSpan({ start: null, end: 'May 2024' })).toBe('May 2024');
    expect(formatSpan({ start: null, end: null, current: true })).toBe('Present');
    expect(formatSpan({ start: null, end: null })).toBe('');
  });
});

describe('published profile', () => {
  it('does not include private résumé fields', () => {
    const blob = JSON.stringify(profile).toLowerCase();
    expect(blob).not.toContain('gpa');
    expect(blob).not.toContain('salary');
    expect(blob).not.toContain('telephone');
    expect(blob).not.toMatch(/\b\d{3}-\d{3}-\d{4}\b/);
  });
});
