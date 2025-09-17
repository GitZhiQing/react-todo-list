import { useState } from 'react';

function TodoAdd({ addTodo }: { addTodo: (text: string) => void }) {
  const [inputValue, setInputValue] = useState('');

  const handleAddTodo = () => {
    if (inputValue.trim()) {
      addTodo(inputValue);
      setInputValue('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  return (
    <div className="add-todo-form">
      <input
        type="text"
        placeholder="添加新任务..."
        value={inputValue}
        onChange={e => setInputValue(e.target.value)}
        onKeyDown={handleKeyPress}
        className="add-todo-input"
      />
      <button onClick={handleAddTodo} disabled={!inputValue.trim()} className="add-todo-button">
        添加
      </button>
    </div>
  );
}

export default TodoAdd;
