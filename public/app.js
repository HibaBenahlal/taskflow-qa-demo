const form = document.querySelector('#task-form');
const input = document.querySelector('#task-title');
const list = document.querySelector('#task-list');
const message = document.querySelector('#message');

async function refreshTasks() {
  const response = await fetch('/api/tasks');
  const tasks = await response.json();
  list.replaceChildren();
  if (tasks.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = 'Aucune tâche pour le moment.';
    list.append(empty);
    return;
  }
  for (const task of tasks) {
    const item = document.createElement('li');
    item.textContent = task.title;
    list.append(item);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  message.textContent = '';
  const response = await fetch('/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: input.value })
  });
  const result = await response.json();
  if (!response.ok) {
    message.textContent = result.error;
    return;
  }
  input.value = '';
  await refreshTasks();
});

refreshTasks();
