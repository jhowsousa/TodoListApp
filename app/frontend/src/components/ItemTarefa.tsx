import React from 'react';
import { Tarefa, useAtualizarTarefa, useConcluirTarefa, useExcluirTarefa } from '../hooks/useTarefas';

interface ItemTarefaProps {
  tarefa: Tarefa;
  onAtualizacao?: () => void;
}

const getPrioridadeClasse = (prioridade: string) => {
  switch (prioridade) {
    case 'ALTA':
      return 'bg-red-100 text-red-800 border-red-300';
    case 'MEDIA':
      return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    case 'BAIXA':
      return 'bg-green-100 text-green-800 border-green-300';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-300';
  }
};

const formatarData = (data?: string) => {
  if (!data) return '';
  const date = new Date(data);
  const hoje = new Date();
  const diferenca = Math.floor((date.getTime() - hoje.getTime()) / (1000 * 60 * 60 * 24));

  if (diferenca === 0) return '🔴 Hoje';
  if (diferenca === 1) return '🟡 Amanhã';
  if (diferenca === -1) return '⚠️ Ontem';
  if (diferenca < -1) return `❌ Vencido há ${Math.abs(diferenca)} dias`;
  if (diferenca > 1) return `📅 Em ${diferenca} dias`;
  return date.toLocaleDateString('pt-BR');
};

export const ItemTarefa: React.FC<ItemTarefaProps> = ({ tarefa, onAtualizacao }) => {
  const atualizarTarefa = useAtualizarTarefa();
  const concluirTarefa = useConcluirTarefa();
  const excluirTarefa = useExcluirTarefa();

  const handleConcluir = async () => {
    try {
      await concluirTarefa.mutateAsync(tarefa.id);
      onAtualizacao?.();
    } catch (erro) {
      console.error('Erro ao concluir tarefa:', erro);
    }
  };

  const handleExcluir = async () => {
    if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
      try {
        await excluirTarefa.mutateAsync(tarefa.id);
        onAtualizacao?.();
      } catch (erro) {
        console.error('Erro ao excluir tarefa:', erro);
      }
    }
  };

  const estaConcluida = tarefa.status === 'CONCLUIDA';

  return (
    <div
      className={`card hover:shadow-lg transition-shadow ${
        estaConcluida ? 'opacity-60' : ''
      }`}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <input
          type="checkbox"
          checked={estaConcluida}
          onChange={handleConcluir}
          disabled={concluirTarefa.isPending}
          className="mt-1 w-5 h-5 cursor-pointer accent-blue-600 disabled:opacity-50"
          aria-label={`Marcar ${tarefa.titulo} como concluída`}
        />

        {/* Conteúdo */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <h3
              className={`font-semibold text-lg ${
                estaConcluida ? 'line-through text-gray-500' : 'text-gray-900'
              }`}
            >
              {tarefa.titulo}
            </h3>
            <span className={`text-xs px-2 py-1 rounded border ${getPrioridadeClasse(tarefa.prioridade)}`}>
              {tarefa.prioridade === 'ALTA' ? '🔴' : tarefa.prioridade === 'MEDIA' ? '🟡' : '🟢'}{' '}
              {tarefa.prioridade}
            </span>
          </div>

          {tarefa.descricao && (
            <p className={`text-sm mb-2 ${estaConcluida ? 'text-gray-400' : 'text-gray-600'}`}>
              {tarefa.descricao}
            </p>
          )}

          <div className="flex items-center gap-3 flex-wrap text-xs text-gray-500">
            {tarefa.categoria && (
              <span className="bg-blue-50 px-2 py-1 rounded">
                📂 {tarefa.categoria}
              </span>
            )}
            {tarefa.dataVencimento && (
              <span className="bg-orange-50 px-2 py-1 rounded">
                {formatarData(tarefa.dataVencimento)}
              </span>
            )}
            <span>Criada em {new Date(tarefa.criadoEm).toLocaleDateString('pt-BR')}</span>
          </div>
        </div>

        {/* Ações */}
        <div className="flex gap-2">
          <button
            onClick={handleExcluir}
            disabled={excluirTarefa.isPending}
            className="btn-danger text-sm py-1 px-2 disabled:opacity-50"
            title="Excluir tarefa"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};
