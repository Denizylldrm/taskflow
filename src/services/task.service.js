import { randomUUID } from 'node:crypto';
import { listTasks, changeTasks } from '../repositories/task.repository.js';

export { listTasks };

function invalid(message) {
  throw Object.assign(new Error(message), { status: 400 });
}

const fields = ['title', 'description', 'assignee', 'priority', 'status'];

function validate(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body) || !Object.keys(body).length) {
    invalid('En az bir görev alanı içeren JSON nesnesi gerekli.');
  }
  for (const key of Object.keys(body)) {
    if (!fields.includes(key)) invalid('Geçersiz alan: ' + key);
  }
  for (const key of ['title', 'assignee']) {
    if (key === 'assignee' && body.assignee === null) continue;
    if (key in body && (typeof body[key] !== 'string' || !body[key].trim())) {
      invalid(key + ' boş olmayan bir metin olmalıdır.');
    }
  }
  if ('description' in body && typeof body.description !== 'string') invalid('description metin olmalıdır.');
  if ('priority' in body && !['low', 'medium', 'high'].includes(body.priority)) invalid('Geçersiz öncelik.');
  if ('status' in body && !['pending', 'in_progress', 'completed'].includes(body.status)) invalid('Geçersiz durum.');
}

function indexOfTask(tasks, id) {
  const index = tasks.findIndex(task => task.id === id);
  if (index < 0) throw Object.assign(new Error('Görev bulunamadı.'), { status: 404 });
  return index;
}

export function getTask(id) {
  const tasks = listTasks();
  return tasks[indexOfTask(tasks, id)];
}

export function createTask(body) {
  validate(body);
  if (!('title' in body)) invalid('title alanı zorunludur.');
  const now = new Date().toISOString();
  const task = {
    id: randomUUID(), description: '', assignee: null, priority: 'medium',
    status: 'pending', ...body, createdAt: now, updatedAt: now
  };
  return changeTasks(tasks => {
    tasks.push(task);
    return task;
  });
}

export function updateTask(id, body) {
  validate(body);
  return changeTasks(tasks => {
    const task = tasks[indexOfTask(tasks, id)];
    return Object.assign(task, body, { updatedAt: new Date().toISOString() });
  });
}

export function deleteTask(id) {
  changeTasks(tasks => tasks.splice(indexOfTask(tasks, id), 1));
}
