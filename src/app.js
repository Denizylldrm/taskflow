import express from 'express';
import { logger } from './middlewares/logger.js';
import { taskRouter } from './routes/task.routes.js';

export const app = express();
app.use(logger);
app.use(express.json());
app.use('/tasks', taskRouter);
app.use((req, res) => res.status(404).json({ error: 'Endpoint bulunamadı.' }));
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  let message = status >= 500 ? 'Sunucu hatası.' : err.message;
  if (err.type === 'entity.parse.failed') message = 'Geçersiz JSON.';
  res.status(status).json({ error: message });
});
