import { create } from 'zustand';

export interface FiltrosTarefas {
  status?: 'ABERTA' | 'CONCLUIDA' | 'ARQUIVADA';
  prioridade?: 'BAIXA' | 'MEDIA' | 'ALTA';
  categoria?: string;
  busca?: string;
  pagina: number;
  limite: number;
}

interface TarefasStore {
  filtros: FiltrosTarefas;
  setStatus: (status?: FiltrosTarefas['status']) => void;
  setPrioridade: (prioridade?: FiltrosTarefas['prioridade']) => void;
  setCategoria: (categoria?: string) => void;
  setBusca: (busca?: string) => void;
  setPagina: (pagina: number) => void;
  limparFiltros: () => void;
}

const FILTROS_INICIAIS: FiltrosTarefas = {
  pagina: 1,
  limite: 10
};

export const useTarefasStore = create<TarefasStore>((set) => ({
  filtros: FILTROS_INICIAIS,

  setStatus: (status) =>
    set((state) => ({
      filtros: { ...state.filtros, status, pagina: 1 }
    })),

  setPrioridade: (prioridade) =>
    set((state) => ({
      filtros: { ...state.filtros, prioridade, pagina: 1 }
    })),

  setCategoria: (categoria) =>
    set((state) => ({
      filtros: { ...state.filtros, categoria, pagina: 1 }
    })),

  setBusca: (busca) =>
    set((state) => ({
      filtros: { ...state.filtros, busca, pagina: 1 }
    })),

  setPagina: (pagina) =>
    set((state) => ({
      filtros: { ...state.filtros, pagina }
    })),

  limparFiltros: () =>
    set(() => ({
      filtros: FILTROS_INICIAIS
    }))
}));
