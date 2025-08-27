import { useState } from 'react';
import TodoList from './TodoList';
import type { Todo } from '../types/Todo';
import { todos as data } from '../data/todos';
import useUser from '../hooks/useUser';

const TodoApp = () => {
  const { user } = useUser();
  const [todos, setTodos] = useState<Todo[]>(data);

  function handleEdit(todo: Todo) {
    if (todo.userName !== user.name) return;

    const nextTodos = todos.map((item) =>
      item.uuid === todo.uuid ? todo : item
    );
    setTodos(nextTodos);
  }

  function handleDelete(uuid: string) {
    const nextTodos = todos.filter((item) => item.uuid !== uuid);
    setTodos(nextTodos);
  }

  return (
    <div className='container'>
      <TodoList todos={todos} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
};

export default TodoApp;
