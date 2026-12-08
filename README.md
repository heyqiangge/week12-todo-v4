# W13 Todo V4.0 RC

基于本地 W12 React + TypeScript 项目升级。此分支保留本地 W12 历史；远程 main 是另一版 W12 实现。

## 运行

```sh
npm ci
npx tsc --noEmit
npm run build
npm run preview
```

打开 preview 实际输出的 URL。路由为 `/`、`/todos` 和未知路径兜底；站内导航使用 Link/NavLink。

TodoPage 沿用 W12 的添加、完成、删除与 localStorage 持久化逻辑。ThemeProvider 位于路由外，主题在切页时保持；刷新后主题恢复 light，未保存的输入草稿在离开页面后重置。

已在生产预览验证任务及完成状态恢复、刷新 /todos、浏览器前进后退、未知路径及跨页主题。部署到静态服务器时需要把未知路径回退到 index.html。
