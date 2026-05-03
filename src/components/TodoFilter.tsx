import { FilterType } from '../types';

interface Props {
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

const LABELS: Record<FilterType, string> = {
  all: 'すべて',
  active: '未完了',
  completed: '完了済み',
};

export function TodoFilter({ filter, onFilterChange, activeCount, completedCount, onClearCompleted }: Props) {
  return (
    <footer className="todo-footer">
      <span className="todo-count">
        <strong>{activeCount}</strong> 件残り
      </span>
      <nav className="filters">
        {(Object.keys(LABELS) as FilterType[]).map(f => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'selected' : ''}`}
            onClick={() => onFilterChange(f)}
          >
            {LABELS[f]}
          </button>
        ))}
      </nav>
      {completedCount > 0 && (
        <button className="clear-completed" onClick={onClearCompleted}>
          完了済みを削除
        </button>
      )}
    </footer>
  );
}
