import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './Header';
import { useTheme } from './ThemeContext';
import { HomePage } from './pages/HomePage';
import { TodoPage } from './pages/TodoPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  const { theme } = useTheme();
  return (
    <BrowserRouter>
      <div className={`app app--${theme}`}>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/todos" element={<TodoPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
