import { useTheme } from './ThemeContext';

export function Header() {
  const { theme, setTheme } = useTheme();
  return (
    <header className={`header header--${theme}`}>
      <h1>Todo V4.0</h1>
      <button
        className="theme-btn"
        onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
      >
        切换到 {theme === 'light' ? 'dark' : 'light'} 主题
      </button>
    </header>
  );
}
