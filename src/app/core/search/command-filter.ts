export interface CommandItem {
  label: string;
  path: string;
  description: string;
  group?: string;
}

export function moveActiveIndex(current: number, count: number, direction: 1 | -1): number {
  if (count <= 0) return 0;
  return (current + direction + count) % count;
}

export function filterCommands(commands: readonly CommandItem[], query: string): CommandItem[] {
  const terms = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter((term) => term.length > 0);
  if (terms.length === 0) return [...commands];

  return commands.filter((command) => {
    const haystack = `${command.label} ${command.description} ${command.path}`.toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}
