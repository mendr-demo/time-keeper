import { createApp } from './app.js';

const port = process.env.PORT || 3000;

createApp().listen(port, () => {
  console.log(`Mock Time Keeper listening on http://localhost:${port}`);
});
