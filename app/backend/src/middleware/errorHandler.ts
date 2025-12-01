import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { logger } from '../utils/logger.js';

export interface ApiError extends Error {
  statusCode?: number;
}

export class AppError extends Error implements ApiError {
  statusCode: number;

  constructor(message: string, statusCode: number = 500) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'AppError';
  }
}

export const errorHandler = (
  err: Error | ApiError | ZodError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Erro de validação Zod
  if (err instanceof ZodError) {
    logger.warn(`Erro de validação em ${req.method} ${req.path}`, {
      erros: err.errors.map((e) => ({
        caminho: e.path.join('.'),
        mensagem: e.message
      }))
    });

    return res.status(400).json({
      sucesso: false,
      erro: 'Erro de validação',
      detalhes: err.errors.map((e) => ({
        caminho: e.path.join('.'),
        mensagem: e.message
      }))
    });
  }

  // Erro da aplicação
  if (err instanceof AppError) {
    const level = err.statusCode >= 500 ? 'error' : 'warn';
    if (level === 'error') {
      logger.error(`${err.message} (${err.statusCode})`, {
        rota: `${req.method} ${req.path}`,
        corpo: req.body
      });
    } else {
      logger.warn(`${err.message} (${err.statusCode})`, {
        rota: `${req.method} ${req.path}`
      });
    }

    return res.status(err.statusCode).json({
      sucesso: false,
      erro: err.message
    });
  }

  // Erro genérico
  logger.error(`Erro não tratado em ${req.method} ${req.path}`, {
    tipo: err.name,
    mensagem: err.message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });

  return res.status(500).json({
    sucesso: false,
    erro: 'Erro interno do servidor',
    mensagem: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
};

export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
