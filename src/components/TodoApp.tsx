import { useState } from 'react';
import TodoList from './TodoList';
import type { Todo } from '../types/Todo';
import { todos as data } from '../data/todos';
import useUser from '../hooks/useUser';
import TodoForm from './TodoForm';
import { Direction, Mode } from '../types/Constants';
import { swapElements } from '../utils/utils';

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

  function handleMove(uuid: string, dir: Direction) {
    const index = todos.findIndex((item) => item.uuid == uuid);

    if (dir == Direction.UP && index !== 0)
      setTodos(swapElements(todos, index - 1, index));
    else if (dir == Direction.DOWN && index + 1 !== todos.length)
      setTodos(swapElements(todos, index + 1, index));
  }

  return (
    <div className='todo-app container'>
      <div className='todo-app__form'>
        <TodoForm mode={Mode.ADD} onSubmit={handleSubmit} />
      </div>
      <TodoList
        todos={todos}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onMove={handleMove}
      />
    </div>
  );
};

export default TodoApp;
