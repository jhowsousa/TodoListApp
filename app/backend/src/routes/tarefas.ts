import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { TarefaCreateSchema, TarefaUpdateSchema, TarefaFilterSchema } from '../schemas/tarefas.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';
import { logger } from '../utils/logger.js';

const router = Router();
const prisma = new PrismaClient();

// ID do usuário (temporário - será substituído por autenticação real)
let USUARIO_ID: string | null = null;

/**
 * Função para obter ou criar usuário de teste
 */
async function obterOuCriarUsuario(): Promise<string> {
  if (USUARIO_ID) {
    return USUARIO_ID;
  }

  // Tentar buscar o primeiro usuário
  let usuario = await prisma.usuario.findFirst();

  if (!usuario) {
    logger.info('Criando usuário de teste...');
    usuario = await prisma.usuario.create({
      data: {
        email: 'usuario@teste.com',
        nome: 'Usuário Teste'
      }
    });
    logger.success(`Usuário de teste criado: ${usuario.id}`);
  }

  USUARIO_ID = usuario.id;
  logger.debug(`Usando usuário: ${USUARIO_ID}`);
  return USUARIO_ID;
}

/**
 * GET /api/tarefas
 * Listar tarefas com filtros opcionais
 */
router.get('/', asyncHandler(async (req: Request, res: Response) => {
  const startTime = Date.now();
  const usuarioId = await obterOuCriarUsuario();
  const filtros = TarefaFilterSchema.parse(req.query);

  logger.debug('Listando tarefas', {
    usuarioId,
    filtros,
    pagina: filtros.pagina,
    limite: filtros.limite
  });

  const tarefas = await prisma.tarefa.findMany({
    where: {
      usuarioId,
      status: filtros.status,
      prioridade: filtros.prioridade,
      categoria: filtros.categoria
    },
    orderBy: [
      { dataVencimento: 'asc' },
      { criadoEm: 'desc' }
    ],
    skip: (filtros.pagina - 1) * filtros.limite,
    take: filtros.limite
  });

  const total = await prisma.tarefa.count({
    where: {
      usuarioId,
      status: filtros.status,
      prioridade: filtros.prioridade,
      categoria: filtros.categoria
    }
  });

  logger.performance('GET /tarefas', Date.now() - startTime, {
    totalEncontrado: total,
    retornando: tarefas.length
  });

  res.json({
    sucesso: true,
    dados: tarefas,
    paginacao: {
      pagina: filtros.pagina,
      limite: filtros.limite,
      total,
      totalPaginas: Math.ceil(total / filtros.limite)
    }
  });
}));

/**
 * GET /api/tarefas/:id
 * Obter uma tarefa específica
 */
router.get('/:id', asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const startTime = Date.now();
  const usuarioId = await obterOuCriarUsuario();

  logger.debug('Buscando tarefa específica', { id, usuarioId });

  const tarefa = await prisma.tarefa.findUnique({
    where: { id },
    include: { usuario: true }
  });

  if (!tarefa) {
    logger.warn('Tarefa não encontrada', { id });
    throw new AppError('Tarefa não encontrada', 404);
  }

  if (tarefa.usuarioId !== usuarioId) {
    logger.warn('Acesso negado a tarefa', { id, usuarioSolicitante: usuarioId, usuarioDaTarefa: tarefa.usuarioId });
    throw new AppError('Acesso negado', 403);
  }

  logger.performance('GET /tarefas/:id', Date.now() - startTime);

  res.json({
    sucesso: true,
    dados: tarefa
  });
}));

/**
 * POST /api/tarefas
 * Criar uma nova tarefa
 */
router.post('/', asyncHandler(async (req: Request, res: Response) => {
  const startTime = Date.now();
  const usuarioId = await obterOuCriarUsuario();
  const dados = TarefaCreateSchema.parse(req.body);

  logger.database('CREATE', 'tarefas', {
    usuarioId,
    titulo: dados.titulo,
    prioridade: dados.prioridade
  });

  const tarefa = await prisma.tarefa.create({
    data: {
      ...dados,
      usuarioId
    }
  });

  logger.performance('POST /tarefas', Date.now() - startTime, {
    tarefaId: tarefa.id,
    titulo: tarefa.titulo
  });

  logger.success(`Tarefa criada: "${tarefa.titulo}"`, { id: tarefa.id });

  res.status(201).json({
    sucesso: true,
    dados: tarefa
  });
}));

/**
 * PUT /api/tarefas/:id
 * Atualizar uma tarefa
 */
router.put('/:id', asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const usuarioId = await obterOuCriarUsuario();
  const dados = TarefaUpdateSchema.parse(req.body);

  // Verificar se tarefa existe e pertence ao usuário
  const tarefaExistente = await prisma.tarefa.findUnique({
    where: { id }
  });

  if (!tarefaExistente) {
    throw new AppError('Tarefa não encontrada', 404);
  }

  if (tarefaExistente.usuarioId !== usuarioId) {
    throw new AppError('Acesso negado', 403);
  }

  const tarefa = await prisma.tarefa.update({
    where: { id },
    data: dados
  });

  res.json({
    sucesso: true,
    dados: tarefa
  });
}));

/**
 * PATCH /api/tarefas/:id/concluir
 * Marcar tarefa como concluída
 */
router.patch('/:id/concluir', asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const usuarioId = await obterOuCriarUsuario();

  const tarefaExistente = await prisma.tarefa.findUnique({
    where: { id }
  });

  if (!tarefaExistente) {
    throw new AppError('Tarefa não encontrada', 404);
  }

  if (tarefaExistente.usuarioId !== usuarioId) {
    throw new AppError('Acesso negado', 403);
  }

  const tarefa = await prisma.tarefa.update({
    where: { id },
    data: {
      status: 'CONCLUIDA',
      concluidoEm: new Date()
    }
  });

  res.json({
    sucesso: true,
    dados: tarefa
  });
}));

/**
 * DELETE /api/tarefas/:id
 * Excluir uma tarefa
 */
router.delete('/:id', asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const usuarioId = await obterOuCriarUsuario();

  const tarefaExistente = await prisma.tarefa.findUnique({
    where: { id }
  });

  if (!tarefaExistente) {
    throw new AppError('Tarefa não encontrada', 404);
  }

  if (tarefaExistente.usuarioId !== usuarioId) {
    throw new AppError('Acesso negado', 403);
  }

  await prisma.tarefa.delete({
    where: { id }
  });

  res.json({
    sucesso: true,
    mensagem: 'Tarefa excluída com sucesso'
  });
}));

export default router;
