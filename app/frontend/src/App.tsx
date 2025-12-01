import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { EntradaTarefa } from './components/EntradaTarefa';
import { FiltrosTarefas } from './components/FiltrosTarefas';
import { ListaTarefas } from './components/ListaTarefas';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutos
      gcTime: 1000 * 60 * 10, // 10 minutos
    },
  },
});

export const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">✅ TodoList App</h1>
            <p className="text-gray-600">Seu gerenciador de tarefas pessoal e profissional</p>
          </div>

          {/* Entrada de Tarefa */}
          <EntradaTarefa />

          {/* Filtros */}
          <FiltrosTarefas />

          {/* Lista de Tarefas */}
          <ListaTarefas />

          {/* Footer */}
          <footer className="mt-12 text-center text-sm text-gray-600 border-t border-gray-200 pt-6">
            <p>Desenvolvido com ❤️ usando React + TypeScript + TailwindCSS</p>
          </footer>
        </div>
      </div>
    </QueryClientProvider>
  );
};

export default App;
