import 'reflect-metadata';
import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import routes from './routes';
import { AppError } from '../errors/AppError';
import '../typeorm/index'

const rawPort = (process.env.PORT || '').trim();
const port = rawPort === '' ? 3333 : Number(rawPort);
if (!Number.isInteger(port) || port < 0 || port > 65535) {
  throw new Error('PORT deve ser um número inteiro entre 0 e 65535.');
}

const app = express();

app.get('/healthz', (_request, response) => {
  response.set('Cache-Control', 'no-store');
  response.status(200).json({ status: 'ok' });
});

app.use(cors());
app.use(express.json());
app.use((err: { type?: string }, _req: import('express').Request,
  res: import('express').Response, next: import('express').NextFunction) => {
  if (err && err.type === 'entity.parse.failed' && !res.headersSent) {
    res.status(400).json({ status: 'error', message: 'JSON inválido.' });
    return;
  }
  next(err);
});

app.use(routes);

app.use((error: Error, request: Request, response: Response, next: NextFunction) => {
      if(error instanceof AppError){
        return response.status(error.statusCode).json({
          status: 'error',
          message: error.message,
        })
      }
        return response.status(500).json({
          status: 'error',
          message: 'Internal server error',
        })
});

app.listen(port, () => {
  console.log(`Servidor na porta ${port}`);
});
