import schema from './schema.json';
import {
  articleCategories,
  experimentCategories,
  experimentStatuses,
  projectCategories,
  projectStatusLabels,
  projectStatuses,
} from './models';

describe('content schema', () => {
  it('re-exports the shared schema', () => {
    expect(articleCategories).toEqual(schema.articleCategories);
    expect(experimentCategories).toEqual(schema.experimentCategories);
    expect(projectCategories).toEqual(schema.projectCategories);
    expect(projectStatuses).toEqual(schema.projectStatuses);
    expect(experimentStatuses).toEqual(schema.experimentStatuses);
  });

  it('labels every project status', () => {
    expect(Object.keys(projectStatusLabels).sort()).toEqual([...projectStatuses].sort());
  });
});
