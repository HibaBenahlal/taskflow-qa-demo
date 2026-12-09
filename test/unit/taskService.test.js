import test from 'node:test';
import assert from 'node:assert/strict';
import { createTaskService } from '../../src/taskService.js';

test('crée une tâche avec un titre nettoyé et un identifiant', () => {
  const service = createTaskService();
  assert.deepEqual(service.create('  Lire le cahier des charges  '), {
    id: 1,
    title: 'Lire le cahier des charges',
    completed: false
  });
});

test('refuse un titre vide', () => {
  const service = createTaskService();
  assert.throws(() => service.create('   '), { status: 400, message: 'Le titre est obligatoire.' });
});

test('réinitialise les tâches et le prochain identifiant', () => {
  const service = createTaskService();
  service.create('Première tâche');
  service.reset();
  assert.deepEqual(service.list(), []);
  assert.equal(service.create('Nouvelle tâche').id, 1);
});
