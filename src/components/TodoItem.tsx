import { useState, KeyboardEvent, useRef, useEffect } from 'react';
import { Todo } from '../types';

interface Props {
  todo: Todo;
  onToggle: () => void;
  onDelete: () => void;
  onEdit: (text: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      const len = editText.length;
      inputRef.current.setSelectionRange(len, len);
    }
  }, [editing, editText.length]);

  const startEdit = () => {
    setEditText(todo.text);
    setEditing(true);
  };

  const commitEdit = () => {
    onEdit(editText);
    setEditing(false);
  };

  const cancelEdit = () => {
    setEditText(todo.text);
    setEditing(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') commitEdit();
    if (e.key === 'Escape') cancelEdit();
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''} ${editing ? 'editing' : ''}`}>
      {editing ? (
        <input
          ref={inputRef}
          className="todo-edit"
          value={editText}
          onChange={e => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={commitEdit}
        />
      ) : (
        <div className="todo-view">
          <input
            type="checkbox"
            className="todo-check"
            checked={todo.completed}
            onChange={onToggle}
            id={`todo-${todo.id}`}
          />
          <label htmlFor={`todo-${todo.id}`} onDoubleClick={startEdit}>
            {todo.text}
          </label>
          <button className="todo-destroy" onClick={onDelete} title="削除">
            ×
          </button>
        </div>
      )}
    </li>
  );
}
