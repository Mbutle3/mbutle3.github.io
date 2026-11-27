import { filterCommands, type CommandItem } from './command-filter';

const commands: CommandItem[] = [
  { label: 'Lab', path: '/lab', description: 'Browser-based experiments' },
  { label: 'Résumé', path: '/resume', description: 'Professional summary' },
];

describe('filterCommands', () => {
  it('returns every command for a blank query', () => {
    expect(filterCommands(commands, '   ')).toEqual(commands);
  });

  it('matches every term against the label, description, or path', () => {
    expect(filterCommands(commands, 'browser lab').map((item) => item.path)).toEqual(['/lab']);
    expect(filterCommands(commands, 'resume').map((item) => item.path)).toEqual(['/resume']);
  });
});
