import React from 'react';
import { useTarefasStore } from '../store/tarefasStore';

export const FiltrosTarefas: React.FC = () => {
  const { filtros, setStatus, setPrioridade, setCategoria, setBusca, limparFiltros } = useTarefasStore();

  return (
    <div className="card mb-6 bg-gray-50">
      <h3 className="font-semibold text-gray-900 mb-4">🔍 Filtros</h3>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        <div>
          <label htmlFor="status-filter" className="block text-sm font-medium text-gray-700 mb-1">
            Status
          </label>
          <select
            id="status-filter"
            value={filtros.status || ''}
            onChange={(e) => setStatus(e.target.value as any || undefined)}
            className="input-base w-full"
          >
            <option value="">Todos</option>
            <option value="ABERTA">Aberta</option>
            <option value="CONCLUIDA">Concluída</option>
            <option value="ARQUIVADA">Arquivada</option>
          </select>
        </div>

        <div>
          <label htmlFor="prioridade-filter" className="block text-sm font-medium text-gray-700 mb-1">
            Prioridade
          </label>
          <select
            id="prioridade-filter"
            value={filtros.prioridade || ''}
            onChange={(e) => setPrioridade(e.target.value as any || undefined)}
            className="input-base w-full"
          >
            <option value="">Todas</option>
            <option value="ALTA">Alta</option>
            <option value="MEDIA">Média</option>
            <option value="BAIXA">Baixa</option>
          </select>
        </div>

        <div>
          <label htmlFor="categoria-filter" className="block text-sm font-medium text-gray-700 mb-1">
            Categoria
          </label>
          <select
            id="categoria-filter"
            value={filtros.categoria || ''}
            onChange={(e) => setCategoria(e.target.value || undefined)}
            className="input-base w-full"
          >
            <option value="">Todas</option>
            <option value="Pessoal">Pessoal</option>
            <option value="Trabalho">Trabalho</option>
            <option value="Saúde">Saúde</option>
          </select>
        </div>

        <div>
          <label htmlFor="busca" className="block text-sm font-medium text-gray-700 mb-1">
            Buscar
          </label>
          <input
            id="busca"
            type="text"
            value={filtros.busca || ''}
            onChange={(e) => setBusca(e.target.value || undefined)}
            placeholder="Digite para buscar..."
            className="input-base w-full"
          />
        </div>
      </div>

      {(filtros.status || filtros.prioridade || filtros.categoria || filtros.busca) && (
        <button
          onClick={limparFiltros}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          ✕ Limpar Filtros
        </button>
      )}
    </div>
  );
};
