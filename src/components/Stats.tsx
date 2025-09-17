import type { Todo } from '../types/todo';

function Stats({ todos }: { todos: Todo[] }) {
  return (
    <div className="stats">
      <div>
        总计<span className="highlight-number">{todos.length}</span>项待办
      </div>
      <div>
        已完成
        <span className="highlight-number">{todos.filter(t => t.done).length}</span>项
      </div>
    </div>
  );
}

export default Stats;
