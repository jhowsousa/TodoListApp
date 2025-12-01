import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const USUARIO_TESTE_ID = 'usuario-teste';

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...');

  // Verificar se usuário já existe
  let usuario = await prisma.usuario.findUnique({
    where: { id: USUARIO_TESTE_ID }
  });

  if (!usuario) {
    usuario = await prisma.usuario.create({
      data: {
        id: USUARIO_TESTE_ID,
        email: 'usuario@teste.com',
        nome: 'Usuário Teste'
      }
    });
    console.log(`✅ Usuário criado: ${usuario.id}`);
  } else {
    console.log(`ℹ️  Usuário já existe: ${usuario.id}`);
  }

  // Limpar tarefas antigas
  await prisma.tarefa.deleteMany({
    where: { usuarioId: USUARIO_TESTE_ID }
  });

  // Criar tarefas de exemplo
  const tarefas = await Promise.all([
    prisma.tarefa.create({
      data: {
        titulo: 'Comprar mantimentos',
        descricao: 'Leite, pão, ovos e queijo',
        prioridade: 'MEDIA',
        categoria: 'Pessoal',
        usuarioId: USUARIO_TESTE_ID
      }
    }),
    prisma.tarefa.create({
      data: {
        titulo: 'Completar documentação do projeto',
        descricao: 'Documentar APIs e componentes',
        prioridade: 'ALTA',
        categoria: 'Trabalho',
        dataVencimento: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 dias
        usuarioId: USUARIO_TESTE_ID
      }
    }),
    prisma.tarefa.create({
      data: {
        titulo: 'Exercício no ginásio',
        descricao: '1 hora de cardio + musculação',
        prioridade: 'BAIXA',
        categoria: 'Saúde',
        padraoRecorrencia: 'DIARIO',
        usuarioId: USUARIO_TESTE_ID
      }
    })
  ]);

  console.log(`✅ ${tarefas.length} tarefas criadas`);
  console.log('🎉 Seed concluído com sucesso!');
}

main()
  .catch((e) => {
    console.error('❌ Erro durante seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
