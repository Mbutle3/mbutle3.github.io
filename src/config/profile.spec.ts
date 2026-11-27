import { formatSpan, groupCompetencies, profile } from './profile';

describe('groupCompetencies', () => {
  it('keeps the first-seen group order and the group note', () => {
    const groups = groupCompetencies(profile.competencies);
    expect(groups.map((group) => group.group)).toEqual([
      'Programming Languages',
      'Backend Engineering',
      'Frontend Engineering',
      'Cloud and Infrastructure',
      'DevOps and Software Delivery',
      'Monitoring and Observability',
      'Computer Science',
    ]);
    expect(groups[0]?.note).toBe('Professional work');
    expect(groups[3]?.note).toContain('exposure');
  });
});

describe('formatSpan', () => {
  it('formats a dated range and leaves undated roles blank', () => {
    expect(formatSpan({ start: '2022', end: null, current: true })).toBe('2022–Present');
    expect(formatSpan({ start: '2020', end: '2022' })).toBe('2020–2022');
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
