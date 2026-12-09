import express from 'express';
import { createTaskService } from './taskService.js';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const publicDirectory = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');

export function createApp({ taskService = createTaskService() } = {}) {
  const app = express();
  app.use(express.json());
  app.use(express.static(publicDirectory));

  app.get('/health', (_request, response) => response.json({ status: 'ok' }));

  app.get('/api/tasks', (_request, response) => {
    response.json(taskService.list());
  });

  app.post('/api/tasks', (request, response, next) => {
    try {
      const task = taskService.create(request.body?.title);
      response.status(201).json(task);
    } catch (error) {
      next(error);
    }
  });

  app.use((error, _request, response, _next) => {
    response.status(error.status || 500).json({ error: error.message || 'Erreur serveur.' });
  });

  return app;
}
