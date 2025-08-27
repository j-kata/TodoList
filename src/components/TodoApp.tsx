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

  function handleEdit(todo: Todo) {
    if (todo.userName !== user.name) return;

    const nextTodos = todos.map((item) =>
      item.uuid == todo.uuid ? todo : item
    );
    setTodos(nextTodos);
  }

  function handleDelete(uuid: string) {
    const nextTodos = todos.filter((todo) => todo.uuid !== uuid);
    setTodos(nextTodos);
  }

  return (
    <div className='container'>
      <TodoList
        user={user}
        todos={todos}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default TodoApp;
