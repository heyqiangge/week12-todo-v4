import { Todo } from './types';

const KEY = 'todos';

export function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (t): t is Todo =>
        t &&
        typeof t.id === 'number' &&
        typeof t.text === 'string' &&
        typeof t.completed === 'boolean'
    );
  } catch (e) {
    console.warn('[loadTodos] 读取失败，回退为空数组', e);
    return [];
  }
}

export const STORAGE_KEY = KEY;
