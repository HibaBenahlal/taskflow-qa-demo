import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { createTaskService } from '../../src/taskService.js';

test('l’API crée une tâche puis la retourne dans la liste', async () => {
  const app = createApp({ taskService: createTaskService() });
  const created = await request(app).post('/api/tasks').send({ title: 'Tester le parcours API' });
  assert.equal(created.status, 201);
  assert.equal(created.body.title, 'Tester le parcours API');
  assert.equal(created.body.completed, false);

  const listed = await request(app).get('/api/tasks');
  assert.equal(listed.status, 200);
  assert.deepEqual(listed.body, [created.body]);
});

test('l’API retourne une erreur lisible pour un titre manquant', async () => {
  const app = createApp({ taskService: createTaskService() });
  const response = await request(app).post('/api/tasks').send({ title: ' ' });
  assert.equal(response.status, 400);
  assert.equal(response.body.error, 'Le titre est obligatoire.');
});
