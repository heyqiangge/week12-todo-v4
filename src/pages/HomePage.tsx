import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <main className="main">
      <h2>欢迎使用 Todo V4.0 RC</h2>
      <p>在任务页面添加、完成和删除待办事项。已保存的任务会在返回页面或刷新后恢复。</p>
      <Link to="/todos">开始管理任务 →</Link>
    </main>
  );
}
