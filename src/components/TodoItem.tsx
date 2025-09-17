import type { Todo } from '../types/todo';

function TodoItem({
  todo,
  toggleTodo,
  deleteTodo,
}: {
  todo: Todo;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
}) {
  return (
    <div className="todo-item-container">
      <div className="todo-checkbox-wrapper">
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => toggleTodo(todo.id)}
          className="todo-checkbox-input"
        />
      </div>

      <div className="todo-text-wrapper">
        <span className={`todo-text-content ${todo.done ? 'completed' : ''}`}>{todo.text}</span>
      </div>

      <div className="todo-delete-wrapper">
        <button onClick={() => deleteTodo(todo.id)} className="todo-delete-button">
          删除
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
