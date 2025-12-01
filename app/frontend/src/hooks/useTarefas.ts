import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const API_BASE = '/api';

export interface Tarefa {
  id: string;
  titulo: string;
  descricao?: string;
  status: 'ABERTA' | 'CONCLUIDA' | 'ARQUIVADA';
  prioridade: 'BAIXA' | 'MEDIA' | 'ALTA';
  categoria?: string;
  dataVencimento?: string;
  padraoRecorrencia: 'NENHUM' | 'DIARIO' | 'SEMANAL' | 'MENSAL';
  etiquetas?: string[];
  criadoEm: string;
  atualizadoEm: string;
  concluidoEm?: string;
}

interface ListaTarefasResponse {
  sucesso: boolean;
  dados: Tarefa[];
  paginacao: {
    pagina: number;
    limite: number;
    total: number;
    totalPaginas: number;
  };
}

interface ApiResponse<T> {
  sucesso: boolean;
  dados?: T;
  erro?: string;
  detalhes?: any[];
}

// ============= QUERIES =============

export const useTarefas = (filtros?: any) => {
  return useQuery({
    queryKey: ['tarefas', filtros],
    queryFn: async () => {
      const { data } = await axios.get<ListaTarefasResponse>(
        `${API_BASE}/tarefas`,
        { params: filtros }
      );
      return data;
    }
  });
};

export const useTarefa = (id: string) => {
  return useQuery({
    queryKey: ['tarefa', id],
    queryFn: async () => {
      const { data } = await axios.get<ApiResponse<Tarefa>>(
        `${API_BASE}/tarefas/${id}`
      );
      return data.dados;
    },
    enabled: !!id
  });
};

// ============= MUTATIONS =============

export const useCriarTarefa = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (dados: Partial<Tarefa>) => {
      const { data } = await axios.post<ApiResponse<Tarefa>>(
        `${API_BASE}/tarefas`,
        dados
      );
      return data.dados;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tarefas'] });
    }
  });
};

export const useAtualizarTarefa = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, dados }: { id: string; dados: Partial<Tarefa> }) => {
      const { data } = await axios.put<ApiResponse<Tarefa>>(
        `${API_BASE}/tarefas/${id}`,
        dados
      );
      return data.dados;
    },
    onSuccess: (tarefa) => {
      queryClient.invalidateQueries({ queryKey: ['tarefas'] });
      queryClient.setQueryData(['tarefa', tarefa?.id], tarefa);
    }
  });
};

export const useConcluirTarefa = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await axios.patch<ApiResponse<Tarefa>>(
        `${API_BASE}/tarefas/${id}/concluir`
      );
      return data.dados;
    },
    onSuccess: (tarefa) => {
      queryClient.invalidateQueries({ queryKey: ['tarefas'] });
      queryClient.setQueryData(['tarefa', tarefa?.id], tarefa);
    }
  });
};

export const useExcluirTarefa = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await axios.delete(`${API_BASE}/tarefas/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tarefas'] });
    }
  });
};
