import { differenceInMinutes, isValid, parseISO } from 'date-fns';
import { nanoid } from 'nanoid';

export function createTimeEntry({ project, startedAt, endedAt, note = '' }) {
  if (!project?.trim()) {
    throw new Error('A project is required');
  }

  const start = parseISO(startedAt);
  const end = parseISO(endedAt);

  if (!isValid(start) || !isValid(end) || end <= start) {
    throw new Error('Provide a valid start and end time');
  }

  return {
    id: nanoid(8),
    project: project.trim(),
    startedAt,
    endedAt,
    note: note.trim(),
    minutes: differenceInMinutes(end, start)
  };
}

export function buildProjectSummary(entries) {
  const summary = entries.reduce((projects, entry) => {
    const project = projects.get(entry.project) ?? { project: entry.project, minutes: 0, entries: 0 };
    project.minutes += entry.minutes;
    project.entries += 1;
    projects.set(entry.project, project);
    return projects;
  }, new Map());

  return [...summary.values()].sort((a, b) => b.minutes - a.minutes);
}
