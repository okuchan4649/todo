import { useTodos } from './hooks/useTodos';
import { TodoInput } from './components/TodoInput';
import { TodoItem } from './components/TodoItem';
import { TodoFilter } from './components/TodoFilter';
import './App.css';

function App() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
    activeCount,
    completedCount,
    totalCount,
  } = useTodos();

  const allCompleted = totalCount > 0 && activeCount === 0;

  return (
    <div className="app">
      <h1 className="app-title">todos</h1>

      <div className="todo-card">
        <TodoInput
          onAdd={addTodo}
          onToggleAll={toggleAll}
          hasItems={totalCount > 0}
          allCompleted={allCompleted}
        />

        {totalCount > 0 && (
          <>
            <ul className="todo-list">
              {todos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={() => toggleTodo(todo.id)}
                  onDelete={() => deleteTodo(todo.id)}
                  onEdit={text => editTodo(todo.id, text)}
                />
              ))}
            </ul>

            <TodoFilter
              filter={filter}
              onFilterChange={setFilter}
              activeCount={activeCount}
              completedCount={completedCount}
              onClearCompleted={clearCompleted}
            />
          </>
        )}

        {totalCount === 0 && (
          <p className="empty-hint">Enterキーでタスクを追加できます</p>
        )}
      </div>

      <p className="tip">ダブルクリックでタスクを編集できます</p>
    </div>
  );
}

export default App;
