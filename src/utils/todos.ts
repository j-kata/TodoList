import { SortDir, SortMode } from '../types/Constants';
import type { Todo } from '../types/Todo';

function createTodo(title: string, userName: string): Todo {
  return {
    uuid: crypto.randomUUID(),
    title,
    date: new Date().toISOString(),
    userName,
    completed: false,
  };
}

function moveUpTodo(todos: Todo[], uuid: string) {
  const index = todos.findIndex((item) => item.uuid == uuid);
  return index === 0 ? todos : swapTodos(todos, index - 1, index);
}

function moveDownTodo(todos: Todo[], uuid: string) {
  const index = todos.findIndex((item) => item.uuid == uuid);
  return index === todos.length - 1
    ? todos
    : swapTodos(todos, index + 1, index);
}

function swapTodos(todos: Todo[], i: number, j: number) {
  const copy = [...todos];
  [copy[i], copy[j]] = [copy[j], copy[i]];
  return copy;
}

function sortTodos(todos: Array<Todo>, mode: SortMode, dir: SortDir) {
  const copy = [...todos];
  switch (mode) {
    case SortMode.DATE:
      return copy.sort((a, b) =>
        sortByDirection(
          new Date(a.date).getTime() - new Date(b.date).getTime(),
          dir
        )
      );
    case SortMode.NAME:
      return copy.sort((a, b) =>
        sortByDirection(a.userName.localeCompare(b.userName), dir)
      );
    default:
      return copy;
  }
}

function sortByDirection(res: number, dir: SortDir) {
  if (res === 0) return 0;
  if (res < 0) return dir === SortDir.ASC ? -1 : 1;
  return dir === SortDir.ASC ? 1 : -1;
}

function localDate(date: string) {
  return new Date(date).toLocaleDateString('sv-SE');
}

export { createTodo, moveUpTodo, moveDownTodo, sortTodos, localDate };
