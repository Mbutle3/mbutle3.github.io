import { formatSpan, groupCompetencies, profile } from './profile';

describe('groupCompetencies', () => {
  it('keeps the first-seen group order', () => {
    expect(groupCompetencies(profile.competencies).map((group) => group.group)).toEqual([
      'Languages',
      'Platforms',
      'Delivery',
    ]);
  });
});

describe('formatSpan', () => {
  it('uses Present when the record is current', () => {
    expect(formatSpan('2022', null)).toBe('2022–Present');
    expect(formatSpan('2020', '2022')).toBe('2020–2022');
  });
});
