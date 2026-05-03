import { useState, KeyboardEvent } from 'react';

interface Props {
  onAdd: (text: string) => void;
  onToggleAll: () => void;
  hasItems: boolean;
  allCompleted: boolean;
}

export function TodoInput({ onAdd, onToggleAll, hasItems, allCompleted }: Props) {
  const [value, setValue] = useState('');

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onAdd(value);
      setValue('');
    }
  };

  return (
    <div className="todo-input-row">
      {hasItems && (
        <button
          className={`toggle-all-btn ${allCompleted ? 'all-completed' : ''}`}
          onClick={onToggleAll}
          title="全て完了にする"
        >
          ❯
        </button>
      )}
      <input
        className="todo-input"
        type="text"
        placeholder="タスクを入力してください..."
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        autoFocus
      />
    </div>
  );
}
