import { Todo } from './types';
import { useTheme } from './ThemeContext';

interface Props {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: Props) {
  const { theme } = useTheme();
  return (
    <li className={`todo-item todo-item--${theme} ${todo.completed ? 'done' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span className="todo-text">{todo.text}</span>
      <button className="del-btn" onClick={() => onDelete(todo.id)}>
        删除
      </button>
    </li>
  );
}
