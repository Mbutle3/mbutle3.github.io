import { groupCompetencies, profile } from './profile';

describe('groupCompetencies', () => {
  it('keeps the first-seen group order', () => {
    expect(groupCompetencies(profile.competencies).map((group) => group.group)).toEqual([
      'Languages',
      'Platforms',
      'Delivery',
    ]);
  });
});
