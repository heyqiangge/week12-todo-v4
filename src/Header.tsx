import { NavLink } from 'react-router-dom';
import { useTheme } from './ThemeContext';

export function Header() {
  const { theme, setTheme } = useTheme();
  return (
    <header className={`header header--${theme}`}>
      <h1>Todo V4.0 RC</h1>
      <nav aria-label="主导航">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>首页</NavLink>
        <NavLink to="/todos" className={({ isActive }) => isActive ? 'active' : ''}>Todo 列表</NavLink>
      </nav>
      <button
        className="theme-btn"
        onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
      >
        切换到 {theme === 'light' ? 'dark' : 'light'} 主题
      </button>
    </header>
  );
}
