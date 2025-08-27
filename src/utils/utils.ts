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

function swapElements<T>(array: Array<T>, index1: number, index2: number) {
  const copyArray = [...array];
  [copyArray[index1], copyArray[index2]] = [
    copyArray[index2],
    copyArray[index1],
  ];
  return copyArray;
}

function localDate(date: string) {
  return new Date(date).toLocaleDateString('sv-SE');
}

export { createTodo, swapElements, localDate };
