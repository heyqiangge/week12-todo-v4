import { useState, useEffect, useRef } from 'react';
import { Todo } from './types';
import { loadTodos, STORAGE_KEY } from './storage';
import { Header } from './Header';
import { TodoItem } from './TodoItem';
import { useTheme } from './ThemeContext';

export function TodoApp() {
  const { theme } = useTheme();
  const [todos, setTodos] = useState<Todo[]>(() => loadTodos());
  const [draft, setDraft] = useState('');
  const idRef = useRef<number>(
    todos.reduce((max, t) => Math.max(max, t.id), 0) + 1
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (e) {
      console.warn('[persist] 写入失败', e);
    }
  }, [todos]);

  const addTodo = () => {
    const text = draft.trim();
    if (!text) return;
    setTodos((prev) => [...prev, { id: idRef.current++, text, completed: false }]);
    setDraft('');
  };

  const toggleTodo = (id: number) =>
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

  const deleteTodo = (id: number) =>
    setTodos((prev) => prev.filter((t) => t.id !== id));

  return (
    <div className={`app app--${theme}`}>
      <Header />
      <main className="main">
        <div className="input-row">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTodo()}
            placeholder="输入任务后回车添加"
          />
          <button onClick={addTodo}>添加</button>
        </div>
        <ul className="todo-list">
          {todos.map((t) => (
            <TodoItem
              key={t.id}
              todo={t}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))}
        </ul>
        {todos.length === 0 && <p className="empty">暂无任务，去添加一条吧。</p>}
        <p className="hint">
          当前主题：<b>{theme}</b>，刷新页面任务不会丢失。
        </p>
      </main>
    </div>
  );
}
