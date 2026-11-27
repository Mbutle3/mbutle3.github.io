import { filterCommands, moveActiveIndex, type CommandItem } from './command-filter';

const commands: CommandItem[] = [
  { label: 'Lab', path: '/lab', description: 'Browser-based experiments' },
  { label: 'Résumé', path: '/resume', description: 'Professional summary' },
];

describe('filterCommands', () => {
  it('returns every command for a blank query', () => {
    expect(filterCommands(commands, '   ')).toEqual(commands);
  });

  it('wraps the highlighted result', () => {
    expect(moveActiveIndex(0, 3, 1)).toBe(1);
    expect(moveActiveIndex(0, 3, -1)).toBe(2);
    expect(moveActiveIndex(0, 0, 1)).toBe(0);
  });

  it('matches every term against the label, description, or path', () => {
    expect(filterCommands(commands, 'browser lab').map((item) => item.path)).toEqual(['/lab']);
    expect(filterCommands(commands, 'resume').map((item) => item.path)).toEqual(['/resume']);
  });
});
