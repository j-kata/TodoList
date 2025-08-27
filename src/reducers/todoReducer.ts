import { Action } from '../types/Constants';
import type { Todo } from '../types/Todo';
import { swapElements } from '../utils/utils';

type ActionType =
  | {
      type: typeof Action.ADD;
      payload: Todo;
    }
  | {
      type: typeof Action.EDIT;
      payload: Todo;
    }
  | {
      type: typeof Action.DELETE;
      payload: string;
    }
  | {
      type: typeof Action.MOVE_UP;
      payload: string;
    }
  | {
      type: typeof Action.MOVE_DOWN;
      payload: string;
    };

const todoReducer = (todos: Todo[], { type, payload }: ActionType) => {
  switch (type) {
    case Action.ADD: {
      return [payload, ...todos];
    }
    case Action.EDIT: {
      return todos.map((todo) => (todo.uuid === payload.uuid ? payload : todo));
    }
    case Action.DELETE: {
      return todos.filter((todo) => todo.uuid !== payload);
    }
    case Action.MOVE_UP: {
      const index = todos.findIndex((item) => item.uuid == payload);
      return index === 0 ? todos : swapElements(todos, index - 1, index);
    }
    case Action.MOVE_DOWN: {
      const index = todos.findIndex((item) => item.uuid == payload);
      return index === todos.length - 1
        ? todos
        : swapElements(todos, index + 1, index);
    }
    default: {
      return todos;
    }
  }
};

export { type ActionType, todoReducer };
