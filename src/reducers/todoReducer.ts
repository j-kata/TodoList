import { Action, SortMode, SortDir } from '../types/Constants';
import type { Todo } from '../types/Todo';
import { moveDownTodo, moveUpTodo } from '../utils/todos';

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
    }
  | {
      type: typeof Action.SORT;
      payload: { mode: SortMode; dir?: SortDir };
    }
  | {
      type: typeof Action.SAVE_AND_UNSORT;
      payload: Todo[];
    };

type State = {
  todos: Todo[];
  sortMode: SortMode;
  sortDir: SortDir;
};

const todoReducer = (state: State, { type, payload }: ActionType): State => {
  const { todos } = state;
  switch (type) {
    case Action.ADD: {
      return { ...state, todos: [payload, ...todos] };
    }
    case Action.EDIT: {
      return {
        ...state,
        todos: todos.map((todo) =>
          todo.uuid === payload.uuid ? payload : todo
        ),
      };
    }
    case Action.DELETE: {
      return { ...state, todos: todos.filter((todo) => todo.uuid !== payload) };
    }
    case Action.MOVE_UP: {
      return { ...state, todos: moveUpTodo(todos, payload) };
    }
    case Action.MOVE_DOWN: {
      return { ...state, todos: moveDownTodo(todos, payload) };
    }
    case Action.SORT: {
      return {
        ...state,
        sortDir: payload.dir ?? SortDir.ASC,
        sortMode: payload.mode,
      };
    }
    case Action.SAVE_AND_UNSORT: {
      return { ...state, sortMode: SortMode.NONE, todos: [...payload] };
    }
    default: {
      return state;
    }
  }
};

export { type ActionType, type State, todoReducer };
