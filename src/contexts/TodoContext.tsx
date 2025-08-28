import { createContext, useEffect, useReducer, type ReactNode } from 'react';
import {
  todoReducer,
  type ActionType,
  type State,
} from '../reducers/TodoReducer';
import { todos as data } from '../data/todos';
import type { Todo } from '../types/Todo';
import { SortDir, SortMode } from '../types/Constants';
import { useStorage } from '../hooks/useStorage';

type TodoContextType = {
  todos: Todo[];
  sortDir: SortDir;
  sortMode: SortMode;
  dispatch: React.Dispatch<ActionType>;
};

const TodoContext = createContext<TodoContextType | null>(null);
const STORAGE_KEY = 'todoStore';

interface TodoProviderProps {
  children: ReactNode;
}

const initialState: State = {
  todos: data,
  sortMode: SortMode.DATE,
  sortDir: SortDir.DESC,
};

const TodoProvider = ({ children }: TodoProviderProps) => {
  const { storedValue, saveToStorage } = useStorage(STORAGE_KEY, initialState);
  const [state, dispatch] = useReducer(todoReducer, storedValue);

  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  const { todos, sortDir, sortMode } = state;
  return (
    <TodoContext.Provider value={{ todos, sortDir, sortMode, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
};

export { TodoProvider, TodoContext };
