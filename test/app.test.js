import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';

describe('mock Time Keeper API', () => {
  it('accepts entries and exposes a project summary', async () => {
    const app = createApp();

    const createResponse = await request(app)
      .post('/entries')
      .send({
        project: 'Demo API',
        startedAt: '2026-07-12T09:00:00Z',
        endedAt: '2026-07-12T09:45:00Z'
      })
      .expect(201);

    expect(createResponse.body.minutes).toBe(45);

    const summaryResponse = await request(app).get('/summary').expect(200);
    expect(summaryResponse.body).toEqual([
      { project: 'Demo API', minutes: 45, entries: 1 }
    ]);
  });

  it('keeps special project names isolated in the summary', async () => {
    const app = createApp();
    const entries = [
      {
        project: '__proto__',
        startedAt: '2026-07-12T09:00:00Z',
        endedAt: '2026-07-12T09:45:00Z'
      },
      {
        project: 'constructor',
        startedAt: '2026-07-12T10:00:00Z',
        endedAt: '2026-07-12T10:30:00Z'
      },
      {
        project: 'Website',
        startedAt: '2026-07-12T11:00:00Z',
        endedAt: '2026-07-12T12:30:00Z'
      },
      {
        project: '__proto__',
        startedAt: '2026-07-12T13:00:00Z',
        endedAt: '2026-07-12T13:30:00Z'
      }
    ];

    for (const entry of entries) {
      await request(app).post('/entries').send(entry).expect(201);
    }

    const summaryResponse = await request(app).get('/summary').expect(200);

    expect(summaryResponse.body).toEqual([
      { project: 'Website', minutes: 90, entries: 1 },
      { project: '__proto__', minutes: 75, entries: 2 },
      { project: 'constructor', minutes: 30, entries: 1 }
    ]);
    expect(Object.prototype).not.toHaveProperty('minutes');
    expect(Object.prototype).not.toHaveProperty('entries');
    expect({}.minutes).toBeUndefined();
    expect({}.entries).toBeUndefined();
  });
});
