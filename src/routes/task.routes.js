import { Router } from 'express';
import * as tasks from '../controllers/task.controller.js';

export const taskRouter = Router();
taskRouter.route('/').get(tasks.list).post(tasks.create);
taskRouter.route('/:id').get(tasks.detail).patch(tasks.update).delete(tasks.remove);
