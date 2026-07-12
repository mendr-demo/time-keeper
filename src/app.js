import express from 'express';
import { buildProjectSummary, createTimeEntry } from './timeEntries.js';

export function createApp() {
  const app = express();
  const entries = [];

  app.use(express.json());

  app.get('/health', (_request, response) => {
    response.json({ status: 'ok' });
  });

  app.get('/entries', (_request, response) => {
    response.json(entries);
  });

  app.post('/entries', (request, response) => {
    try {
      const entry = createTimeEntry(request.body);
      entries.push(entry);
      response.status(201).json(entry);
    } catch (error) {
      response.status(400).json({ error: error.message });
    }
  });

  app.get('/summary', (_request, response) => {
    response.json(buildProjectSummary(entries));
  });

  return app;
}
