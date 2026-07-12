import { describe, expect, it } from 'vitest';
import { buildProjectSummary, createTimeEntry } from '../src/timeEntries.js';

describe('createTimeEntry', () => {
  it('creates a time entry with its duration in minutes', () => {
    const entry = createTimeEntry({
      project: 'Website refresh',
      startedAt: '2026-07-12T09:00:00Z',
      endedAt: '2026-07-12T10:30:00Z',
      note: '  Navigation updates  '
    });

    expect(entry).toMatchObject({
      project: 'Website refresh',
      minutes: 90,
      note: 'Navigation updates'
    });
    expect(entry.id).toHaveLength(8);
  });

  it('rejects entries without a project or a valid time range', () => {
    expect(() => createTimeEntry({
      project: '',
      startedAt: '2026-07-12T09:00:00Z',
      endedAt: '2026-07-12T10:00:00Z'
    })).toThrow('A project is required');

    expect(() => createTimeEntry({
      project: 'Demo',
      startedAt: '2026-07-12T10:00:00Z',
      endedAt: '2026-07-12T09:00:00Z'
    })).toThrow('Provide a valid start and end time');
  });
});

describe('buildProjectSummary', () => {
  it('groups entries by project and sorts them by time spent', () => {
    const summary = buildProjectSummary([
      { project: 'Website', minutes: 30 },
      { project: 'Mobile app', minutes: 90 },
      { project: 'Website', minutes: 45 }
    ]);

    expect(summary).toEqual([
      { project: 'Mobile app', minutes: 90, entries: 1 },
      { project: 'Website', minutes: 75, entries: 2 }
    ]);
  });
});
