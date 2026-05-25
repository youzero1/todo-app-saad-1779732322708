import { useTodos } from '@/hooks/useTodos';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import TodoFooter from '@/components/TodoFooter';
import { CheckSquare } from 'lucide-react';

export default function TodoPage() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    activeCount,
    completedCount,
  } = useTodos();

  return (
    <div className="min-h-screen bg-base text-text flex flex-col items-center px-4 py-12">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <CheckSquare className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-text">My Todos</h1>
        </div>

        {/* Input */}
        <TodoInput onAdd={addTodo} />

        {/* List */}
        <div className="mt-4">
          {todos.length === 0 ? (
            <div className="text-center py-16 text-muted">
              <p className="text-lg font-medium">No tasks here!</p>
              <p className="text-sm mt-1">
                {filter === 'all'
                  ? 'Add a new task above to get started.'
                  : filter === 'active'
                  ? 'All tasks are completed.'
                  : 'No completed tasks yet.'}
              </p>
            </div>
          ) : (
            <TodoList
              todos={todos}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          )}
        </div>

        {/* Footer */}
        <TodoFooter
          filter={filter}
          setFilter={setFilter}
          activeCount={activeCount}
          completedCount={completedCount}
          onClearCompleted={clearCompleted}
        />
      </div>
    </div>
  );
}
