import React from 'react';
import { useTarefas } from '../hooks/useTarefas';
import { useTarefasStore } from '../store/tarefasStore';
import { ItemTarefa } from './ItemTarefa';

export const ListaTarefas: React.FC = () => {
  const filtros = useTarefasStore((state) => state.filtros);
  const { data, isLoading, isError, error, refetch } = useTarefas(filtros);

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="card h-32 bg-gradient-to-r from-gray-200 to-gray-100 animate-pulse" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="card bg-red-50 border border-red-200">
        <div className="text-red-800 mb-4">
          <h3 className="font-semibold mb-2">⚠️ Erro ao carregar tarefas</h3>
          <p className="text-sm">{(error as any)?.message || 'Tente novamente mais tarde'}</p>
        </div>
        <button
          onClick={() => refetch()}
          className="btn-primary text-sm"
        >
          🔄 Tentar Novamente
        </button>
      </div>
    );
  }

  const tarefas = data?.dados || [];
  const totalTarefas = data?.paginacao.total || 0;

  if (totalTarefas === 0) {
    return (
      <div className="card text-center py-12">
        <div className="text-5xl mb-4">📭</div>
        <h2 className="text-xl font-semibold text-gray-700 mb-2">Nenhuma tarefa encontrada</h2>
        <p className="text-gray-500">Crie uma nova tarefa para começar!</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Tarefas ({tarefas.length} de {totalTarefas})
        </h2>
        {data?.paginacao && (
          <span className="text-sm text-gray-500">
            Página {data.paginacao.pagina} de {data.paginacao.totalPaginas}
          </span>
        )}
      </div>

      <div className="space-y-3">
        {tarefas.map((tarefa) => (
          <ItemTarefa
            key={tarefa.id}
            tarefa={tarefa}
            onAtualizacao={() => refetch()}
          />
        ))}
      </div>
    </div>
  );
};
