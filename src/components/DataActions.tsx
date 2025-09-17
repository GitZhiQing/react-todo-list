import type { Todo } from '../types/todo';

function DataActions({
  todos,
  clearAllData,
  testLocalStorage,
  exportData,
  importData,
}: {
  todos: Todo[];
  clearAllData: () => void;
  testLocalStorage: () => void;
  exportData: () => void;
  importData: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="actions">
      <span className="save-status">已自动保存</span>
      <button onClick={testLocalStorage}>测试存储</button>
      {todos.length > 0 && (
        <>
          <button onClick={exportData}>导出数据</button>
          <label>
            导入数据
            <input type="file" accept=".json" onChange={importData} />
          </label>
          <button onClick={clearAllData}>清除所有</button>
        </>
      )}
    </div>
  );
}

export default DataActions;
