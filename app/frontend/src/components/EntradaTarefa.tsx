import React, { useState } from 'react';
import { useCriarTarefa } from '../hooks/useTarefas';

interface EntradaTarefaProps {
  onTarefaCriada?: () => void;
}

export const EntradaTarefa: React.FC<EntradaTarefaProps> = ({ onTarefaCriada }) => {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [prioridade, setPrioridade] = useState<'BAIXA' | 'MEDIA' | 'ALTA'>('MEDIA');
  const [categoria, setCategoria] = useState('Pessoal');

  const criarTarefa = useCriarTarefa();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!titulo.trim()) return;

    try {
      await criarTarefa.mutateAsync({
        titulo: titulo.trim(),
        descricao: descricao.trim() || undefined,
        prioridade,
        categoria
      });

      setTitulo('');
      setDescricao('');
      setPrioridade('MEDIA');
      setCategoria('Pessoal');
      onTarefaCriada?.();
    } catch (erro) {
      console.error('Erro ao criar tarefa:', erro);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleSubmit(e as any);
    } else if (e.key === 'Escape') {
      setTitulo('');
      setDescricao('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card mb-6">
      <div className="space-y-4">
        <div>
          <label htmlFor="titulo" className="block text-sm font-medium text-gray-700 mb-1">
            Título da Tarefa *
          </label>
          <input
            id="titulo"
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Digite o título da tarefa..."
            maxLength={255}
            className="input-base w-full"
            autoFocus
          />
          <p className="text-xs text-gray-500 mt-1">{titulo.length}/255</p>
        </div>

        <div>
          <label htmlFor="descricao" className="block text-sm font-medium text-gray-700 mb-1">
            Descrição (opcional)
          </label>
          <textarea
            id="descricao"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Adicione mais detalhes..."
            maxLength={2000}
            rows={3}
            className="input-base w-full"
          />
          <p className="text-xs text-gray-500 mt-1">{descricao.length}/2000</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="prioridade" className="block text-sm font-medium text-gray-700 mb-1">
              Prioridade
            </label>
            <select
              id="prioridade"
              value={prioridade}
              onChange={(e) => setPrioridade(e.target.value as any)}
              className="input-base w-full"
            >
              <option value="BAIXA">Baixa</option>
              <option value="MEDIA">Média</option>
              <option value="ALTA">Alta</option>
            </select>
          </div>

          <div>
            <label htmlFor="categoria" className="block text-sm font-medium text-gray-700 mb-1">
              Categoria
            </label>
            <select
              id="categoria"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              className="input-base w-full"
            >
              <option value="Pessoal">Pessoal</option>
              <option value="Trabalho">Trabalho</option>
              <option value="Saúde">Saúde</option>
              <option value="Outro">Outro</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={criarTarefa.isPending || !titulo.trim()}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {criarTarefa.isPending ? 'Criando...' : '➕ Adicionar Tarefa'}
          </button>
          <button
            type="button"
            onClick={() => {
              setTitulo('');
              setDescricao('');
            }}
            className="btn-secondary"
          >
            Limpar
          </button>
        </div>

        {criarTarefa.isError && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            Erro ao criar tarefa. Tente novamente.
          </div>
        )}
      </div>
    </form>
  );
};
