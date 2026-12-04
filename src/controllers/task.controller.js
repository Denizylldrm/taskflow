import * as service from '../services/task.service.js';

export function list(req, res) {
  res.json(service.listTasks());
}

export function create(req, res) {
  const task = service.createTask(req.body);
  res.location('/tasks/' + task.id).status(201).json(task);
}

export function detail(req, res) {
  res.json(service.getTask(req.params.id));
}

export function update(req, res) {
  res.json(service.updateTask(req.params.id, req.body));
}

export function remove(req, res) {
  service.deleteTask(req.params.id);
  res.status(204).end();
}
