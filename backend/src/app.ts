import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { errorMiddleware } from './middleware/error.middleware.js';
import { notFoundMiddleware } from './middleware/notFound.middleware.js';
import { apiRouter } from './routes.js';
const app = express();
app.use(cors({ origin: env.FRONTEND_URL }));
app.use(express.json());
app.use('/api', apiRouter);
// In production one server hosts everything: the built frontend is served next to the API.
const frontendDist = fileURLToPath(new URL('../../frontend/dist', import.meta.url));
if (env.NODE_ENV === 'production' && existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  // Page URLs such as /admin/products belong to React Router, so they all load index.html.
  app.use((request, response, next) => {
    if (request.method !== 'GET' || request.path.startsWith('/api') || !request.accepts('html')) return next();
    response.sendFile('index.html', { root: frontendDist });
  });
}
app.use(notFoundMiddleware);
app.use(errorMiddleware);
export default app;
