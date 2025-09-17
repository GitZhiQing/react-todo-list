import type { Todo } from '../types/todo';
import Stats from './Stats';
import DataActions from './DataActions';

function Footer({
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
    <div className="footer">
      <div className="footer-content">
        <Stats todos={todos} />
        <DataActions
          todos={todos}
          clearAllData={clearAllData}
          testLocalStorage={testLocalStorage}
          exportData={exportData}
          importData={importData}
        />
      </div>
    </div>
  );
}

export default Footer;
