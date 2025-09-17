import { useState } from 'react';
import TodoAdd from './components/TodoAdd';
import TodoFilter from './components/TodoFilter';
import TodoList from './components/TodoList';
import Header from './components/Header';
import Footer from './components/Footer';
import { useTodos } from './hooks/useTodos';
import './App.css';

function App() {
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const {
    todos,
    addTodo,
    deleteTodo,
    toggleTodo,
    filterTodos,
    clearAllData,
    testLocalStorage,
    exportData,
    importData,
  } = useTodos();

  return (
    <div className="app-container">
      <Header />

      <div className="main-content">
        <div className="filter-container">
          <div className="filter-buttons">
            <TodoFilter setFilter={setFilter} currentFilter={filter} />
          </div>
          <div className="filter-count">
            共<span className="highlight-number">{filterTodos(filter).length}</span>
            条数据
          </div>
        </div>

        <div className="todo-list-container">
          <TodoList
            todos={filterTodos(filter)}
            deleteTodo={deleteTodo}
            toggleTodo={toggleTodo}
            filter={filter}
          />
        </div>

        <div className="add-todo-container">
          <TodoAdd addTodo={addTodo} />
        </div>
      </div>

      <Footer
        todos={todos}
        clearAllData={clearAllData}
        testLocalStorage={testLocalStorage}
        exportData={exportData}
        importData={importData}
      />
    </div>
  );
}

export default App;
