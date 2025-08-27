import { createContext, useReducer, type ReactNode } from 'react';
import { todoReducer, type ActionType } from '../reducers/TodoReducer';
import { todos as data } from '../data/todos';
import type { Todo } from '../types/Todo';

type TodoContextType = {
  todos: Todo[];
  dispatch: React.Dispatch<ActionType>;
};

const TodoContext = createContext<TodoContextType | null>(null);

interface TodoProviderProps {
  children: ReactNode;
}
const TodoProvider = ({ children }: TodoProviderProps) => {
  const [todos, dispatch] = useReducer(todoReducer, data);

  return (
    <TodoContext.Provider value={{ todos, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
};

export { TodoProvider, TodoContext };
