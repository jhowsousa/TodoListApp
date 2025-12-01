import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { errorHandler } from './middleware/errorHandler.js';
import tarefasRouter from './routes/tarefas.js';
import { logger } from './utils/logger.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

logger.info(`Iniciando servidor em modo ${process.env.NODE_ENV || 'production'}`, {
  PORT,
  CORS_ORIGIN
});

// ========== MIDDLEWARES ==========

// Parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

logger.debug('CORS configurado', { origin: CORS_ORIGIN });

// Logging com timing
app.use((req: Request, res: Response, next: NextFunction) => {
  const startTime = Date.now();
  const originalSend = res.send;

  res.send = function(data: any) {
    const duration = Date.now() - startTime;
    logger.request(req.method, req.path, res.statusCode, duration);
    return originalSend.call(this, data);
  };

  next();
});

// ========== ROTAS ==========

app.get('/health', (req, res) => {
  logger.success('Health check');
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.use('/api/tarefas', tarefasRouter);

// ========== TRATAMENTO DE ERROS ==========

app.use((req, res) => {
  logger.warn(`Rota não encontrada: ${req.method} ${req.path}`);
  res.status(404).json({
    sucesso: false,
    erro: 'Rota não encontrada'
  });
});

app.use(errorHandler);

// ========== INICIALIZAR SERVIDOR ==========

app.listen(PORT, () => {
  logger.success(`Servidor iniciado com sucesso!`, {
    URL: `http://localhost:${PORT}`,
    CORS: CORS_ORIGIN,
    Modo: process.env.NODE_ENV || 'development'
  });
});

export default app;
