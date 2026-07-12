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
});
