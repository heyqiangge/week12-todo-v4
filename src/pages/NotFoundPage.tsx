import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <main className="main">
      <h2>404 · 页面不存在</h2>
      <p>当前路径没有对应页面。</p>
      <Link to="/">返回首页</Link>
    </main>
  );
}
