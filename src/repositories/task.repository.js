import { readFileSync, writeFileSync, renameSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const file = fileURLToPath(new URL('../../data/tasks.json', import.meta.url));

export function listTasks() {
  return JSON.parse(readFileSync(file, 'utf8'));
}

// Tek süreçte okuma ve yazma arasına başka bir istek giremez.
export function changeTasks(change) {
  const tasks = listTasks();
  const result = change(tasks);
  const temporary = file + '.tmp';
  writeFileSync(temporary, JSON.stringify(tasks, null, 2) + '\n');
  renameSync(temporary, file);
  return result;
}
