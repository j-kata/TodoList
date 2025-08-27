import { useState } from 'react';
import TodoList from './TodoList';
import type { Todo } from '../types/Todo';
import { todos as data } from '../data/todos';
import useUser from '../hooks/useUser';
import TodoForm from './TodoForm';

const TodoApp = () => {
  const { user } = useUser();
  const [todos, setTodos] = useState<Todo[]>(data);

  function handleSubmit(title: string) {
    setTodos([
      {
        uuid: crypto.randomUUID(),
        title,
        date: new Date().toISOString(),
        userName: user.name,
        completed: false,
      },
      ...todos,
    ]);
  }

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
    <div className='todo-app container'>
      <div className='todo-app__form'>
        <TodoForm mode='add' onSubmit={handleSubmit} />
      </div>
      <TodoList todos={todos} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
};

export default TodoApp;
