import { z } from 'zod';

export const TarefaCreateSchema = z.object({
  titulo: z.string()
    .min(1, 'Título é obrigatório')
    .max(255, 'Título deve ter no máximo 255 caracteres'),
  descricao: z.string()
    .max(2000, 'Descrição deve ter no máximo 2000 caracteres')
    .optional(),
  prioridade: z.enum(['BAIXA', 'MEDIA', 'ALTA']).default('MEDIA'),
  categoria: z.string().optional(),
  dataVencimento: z.coerce.date().optional(),
  padraoRecorrencia: z.enum(['NENHUM', 'DIARIO', 'SEMANAL', 'MENSAL']).default('NENHUM'),
  etiquetas: z.array(z.string()).default([])
});

export const TarefaUpdateSchema = TarefaCreateSchema.partial();

export const TarefaFilterSchema = z.object({
  status: z.enum(['ABERTA', 'CONCLUIDA', 'ARQUIVADA']).optional(),
  prioridade: z.enum(['BAIXA', 'MEDIA', 'ALTA']).optional(),
  categoria: z.string().optional(),
  pagina: z.coerce.number().int().positive().default(1),
  limite: z.coerce.number().int().positive().max(100).default(10)
});

export type TarefaCreateInput = z.infer<typeof TarefaCreateSchema>;
export type TarefaUpdateInput = z.infer<typeof TarefaUpdateSchema>;
export type TarefaFilterInput = z.infer<typeof TarefaFilterSchema>;
