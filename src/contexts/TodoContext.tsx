import { createContext, useReducer, type ReactNode } from 'react';
import {
  todoReducer,
  type ActionType,
  type State,
} from '../reducers/TodoReducer';
import { todos as data } from '../data/todos';
import type { Todo } from '../types/Todo';
import { SortDir, SortMode } from '../types/Constants';

type TodoContextType = {
  todos: Todo[];
  sortDir: SortDir;
  sortMode: SortMode;
  dispatch: React.Dispatch<ActionType>;
};

const TodoContext = createContext<TodoContextType | null>(null);

interface TodoProviderProps {
  children: ReactNode;
}

const initialState: State = {
  todos: data,
  sortMode: SortMode.DATE,
  sortDir: SortDir.DESC,
};

const TodoProvider = ({ children }: TodoProviderProps) => {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  const { todos, sortDir, sortMode } = state;
  return (
    <TodoContext.Provider value={{ todos, sortDir, sortMode, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
};

export { TodoProvider, TodoContext };
