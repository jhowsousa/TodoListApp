import request from 'supertest';
import express, { Express } from 'express';
import tarefasRouter from '../../routes/tarefas';

describe('Tarefas API - CRUD', () => {
  let app: Express;

  beforeAll(() => {
    app = express();
    app.use(express.json());
    app.use('/api/tarefas', tarefasRouter);
  });

  describe('POST /api/tarefas - Criar Tarefa', () => {
    it('deve criar uma nova tarefa com dados válidos', async () => {
      const tarefa = {
        titulo: 'Tarefa de Teste',
        descricao: 'Descrição da tarefa',
        prioridade: 'ALTA'
      };

      const res = await request(app)
        .post('/api/tarefas')
        .send(tarefa)
        .expect(201);

      expect(res.body.sucesso).toBe(true);
      expect(res.body.dados).toHaveProperty('id');
      expect(res.body.dados.titulo).toBe(tarefa.titulo);
    });

    it('deve rejeitar tarefa sem título', async () => {
      const tarefa = {
        descricao: 'Descrição sem título'
      };

      const res = await request(app)
        .post('/api/tarefas')
        .send(tarefa)
        .expect(400);

      expect(res.body.sucesso).toBe(false);
      expect(res.body.erro).toBe('Erro de validação');
    });

    it('deve rejeitar título com mais de 255 caracteres', async () => {
      const tarefa = {
        titulo: 'a'.repeat(256)
      };

      const res = await request(app)
        .post('/api/tarefas')
        .send(tarefa)
        .expect(400);

      expect(res.body.sucesso).toBe(false);
    });
  });

  describe('GET /api/tarefas - Listar Tarefas', () => {
    it('deve retornar lista de tarefas', async () => {
      const res = await request(app)
        .get('/api/tarefas')
        .expect(200);

      expect(res.body.sucesso).toBe(true);
      expect(Array.isArray(res.body.dados)).toBe(true);
      expect(res.body.paginacao).toHaveProperty('total');
    });

    it('deve filtrar tarefas por prioridade', async () => {
      const res = await request(app)
        .get('/api/tarefas?prioridade=ALTA')
        .expect(200);

      expect(res.body.sucesso).toBe(true);
      res.body.dados.forEach((t: any) => {
        expect(t.prioridade).toBe('ALTA');
      });
    });

    it('deve respeitar paginação', async () => {
      const res = await request(app)
        .get('/api/tarefas?pagina=1&limite=5')
        .expect(200);

      expect(res.body.paginacao.pagina).toBe(1);
      expect(res.body.paginacao.limite).toBe(5);
    });
  });

  describe('GET /api/tarefas/:id - Obter Tarefa', () => {
    it('deve retornar 404 para tarefa inexistente', async () => {
      const res = await request(app)
        .get('/api/tarefas/id-invalido')
        .expect(404);

      expect(res.body.sucesso).toBe(false);
      expect(res.body.erro).toBe('Tarefa não encontrada');
    });
  });

  describe('PUT /api/tarefas/:id - Atualizar Tarefa', () => {
    it('deve retornar 404 ao atualizar tarefa inexistente', async () => {
      const res = await request(app)
        .put('/api/tarefas/id-invalido')
        .send({ titulo: 'Novo título' })
        .expect(404);

      expect(res.body.sucesso).toBe(false);
    });
  });

  describe('DELETE /api/tarefas/:id - Excluir Tarefa', () => {
    it('deve retornar 404 ao excluir tarefa inexistente', async () => {
      const res = await request(app)
        .delete('/api/tarefas/id-invalido')
        .expect(404);

      expect(res.body.sucesso).toBe(false);
    });
  });
});
