# Mock Time Keeper

A deliberately small mock JavaScript time-tracking API for demos and tests.

## Run it

```bash
npm install
npm start
```

The API exposes:

- `GET /health` — basic health check
- `GET /entries` — list submitted entries
- `POST /entries` — add an entry with `project`, `startedAt`, `endedAt`, and optional `note`
- `GET /summary` — total minutes and entry counts by project

## Test

```bash
npm test
```
