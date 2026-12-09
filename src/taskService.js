export function createTaskService() {
  let tasks = [];
  let nextId = 1;

  return {
    list() {
      return tasks;
    },

    create(title) {
      const normalizedTitle = typeof title === 'string' ? title.trim() : '';
      if (!normalizedTitle) {
        const error = new Error('Le titre est obligatoire.');
        error.status = 400;
        throw error;
      }

      const task = { id: nextId++, title: normalizedTitle, completed: false };
      tasks = [...tasks, task];
      return task;
    },

    reset() {
      tasks = [];
      nextId = 1;
    }
  };
}
