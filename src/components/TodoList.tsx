import TodoItem from './TodoItem';
import type { Todo } from '../types/todo';

function TodoList({
  todos,
  toggleTodo,
  deleteTodo,
  filter,
}: {
  todos: Todo[];
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
  filter: 'all' | 'active' | 'completed';
}) {
  if (todos.length === 0) {
    let emptyTitle = '暂无任务';
    let emptyMessage = '添加一个新任务开始管理你的待办事项';

    if (filter === 'active') {
      emptyTitle = '没有待完成的任务';
      emptyMessage = '太棒了！你已经完成了所有任务';
    } else if (filter === 'completed') {
      emptyTitle = '没有已完成的任务';
      emptyMessage = '完成一些任务后，它们将显示在这里';
    }

    return (
      <div className="empty-state">
        <div>{emptyTitle}</div>
        <div>{emptyMessage}</div>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
      ))}
    </div>
  );
}

export default TodoList;
