import { useState, useEffect } from 'react';
import type { Todo } from '../types/todo';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [nextId, setNextId] = useState(1);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    try {
      const savedTodos = localStorage.getItem('todos');
      const savedNextId = localStorage.getItem('nextId');

      if (savedTodos) {
        const parsedTodos = JSON.parse(savedTodos);
        setTodos(parsedTodos);
      }

      if (savedNextId) {
        const parsedNextId = parseInt(savedNextId, 10);
        setNextId(parsedNextId);
      }

      setIsInitialized(true);
    } catch (error) {
      console.error('加载本地数据失败:', error);
      setIsInitialized(true);
    }
  }, []);

  useEffect(() => {
    if (!isInitialized) return;

    try {
      localStorage.setItem('todos', JSON.stringify(todos));
      localStorage.setItem('nextId', nextId.toString());
    } catch (error) {
      console.error('保存数据失败:', error);
    }
  }, [todos, nextId, isInitialized]);

  function addTodo(text: string) {
    setTodos([...todos, { id: nextId, text, done: false }]);
    setNextId(nextId + 1);
  }

  function deleteTodo(id: number) {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  function toggleTodo(id: number) {
    setTodos(todos.map(todo => (todo.id === id ? { ...todo, done: !todo.done } : todo)));
  }

  function filterTodos(filter: 'all' | 'active' | 'completed') {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.done);
      case 'completed':
        return todos.filter(todo => todo.done);
      default:
        return todos;
    }
  }

  function clearAllData() {
    if (confirm('确定要清除所有任务吗？此操作不可恢复。')) {
      setTodos([]);
      setNextId(1);
      localStorage.removeItem('todos');
      localStorage.removeItem('nextId');
    }
  }

  function testLocalStorage() {
    try {
      const testData = localStorage.getItem('todos');
      const testNextId = localStorage.getItem('nextId');
      alert(`localStorage数据:\ntodos: ${testData}\nnextId: ${testNextId}`);
    } catch (error) {
      alert(`localStorage测试失败: ${error}`);
    }
  }

  function exportData() {
    try {
      const data = {
        todos,
        exportDate: new Date().toISOString(),
        totalCount: todos.length,
        completedCount: todos.filter(t => t.done).length,
      };

      const dataStr = JSON.stringify(data, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `todo-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('导出数据失败:', error);
      alert('导出数据失败，请重试。');
    }
  }

  function importData(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = e => {
      try {
        const content = e.target?.result as string;
        const data = JSON.parse(content);

        if (data.todos && Array.isArray(data.todos)) {
          const validTodos = data.todos.filter(
            (todo: Todo) =>
              todo &&
              typeof todo.id === 'number' &&
              typeof todo.text === 'string' &&
              typeof todo.done === 'boolean'
          );

          if (validTodos.length === 0) {
            alert('导入失败：文件中没有有效的任务数据。');
            return;
          }

          if (confirm(`确定要导入 ${validTodos.length} 个任务吗？当前数据将被覆盖。`)) {
            const importedTodos = validTodos.map((todo: Todo, index: number) => ({
              ...todo,
              id: index + 1,
            }));

            setTodos(importedTodos);
            setNextId(importedTodos.length + 1);
            alert('数据导入成功！');
          }
        } else {
          alert('导入失败：文件格式不正确。');
        }
      } catch (error) {
        console.error('导入数据失败:', error);
        alert('导入失败：文件格式错误或数据损坏。');
      }
    };
    reader.readAsText(file);

    event.target.value = '';
  }

  return {
    todos,
    nextId,
    isInitialized,
    addTodo,
    deleteTodo,
    toggleTodo,
    filterTodos,
    clearAllData,
    testLocalStorage,
    exportData,
    importData,
  };
}
