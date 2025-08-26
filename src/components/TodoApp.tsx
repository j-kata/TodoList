import { useState } from 'react';
import type { User } from '../types/User';
import TodoList from './TodoList';
import type { Todo } from '../types/Todo';
import { todos as data } from '../data/todos';

interface TodoListProps {
  user: User;
}

const TodoApp = ({ user }: TodoListProps) => {
  const [todos, setTodos] = useState<Todo[]>(data);
  return (
    <div className='container'>
      <TodoList user={user} todos={todos} />
    </div>
  );
};

export default TodoApp;
