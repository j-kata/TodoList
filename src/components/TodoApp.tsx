import TodoList from './TodoList';
import TodoForm from './TodoForm';
import { Action, Mode, SortDir, SortMode } from '../types/Constants';
import useTodos from '../hooks/useTodos';
import useUser from '../hooks/useUser';
import { createTodo, sortTodos } from '../utils/todos';
import TodoNav from './TodoNav';
import { useMemo } from 'react';

const TodoApp = () => {
  const { todos, sortMode, sortDir, dispatch } = useTodos();
  const { user } = useUser();
  const sortedTodos = useMemo(
    () => sortTodos([...todos], sortMode, sortDir),
    [todos, sortMode, sortDir]
  );

  const oppositeDir = () =>
    sortDir === SortDir.ASC ? SortDir.DESC : SortDir.ASC;

  function handleSubmit(title: string) {
    dispatch({
      type: Action.ADD,
      payload: createTodo(title, user.name),
    });
  }

  function handleChange(mode: SortMode) {
    const dir = sortMode == mode ? oppositeDir() : SortDir.ASC;
    dispatch({ type: Action.SORT, payload: { mode, dir } });
  }

  function handleMove() {
    dispatch({ type: Action.SAVE_AND_UNSORT, payload: sortedTodos });
  }

  return (
    <div className='todo-app container'>
      <div className='todo-app__form'>
        <TodoForm mode={Mode.ADD} onSubmit={handleSubmit} />
      </div>
      <div className='todo-app__list'>
        <TodoNav mode={sortMode} dir={sortDir} onChange={handleChange} />
        <TodoList todos={sortedTodos} onMove={handleMove} />
      </div>
    </div>
  );
};

export default TodoApp;
