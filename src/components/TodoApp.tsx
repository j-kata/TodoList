import TodoList from './TodoList';
import TodoForm from './TodoForm';
import { Action, Mode } from '../types/Constants';
import useTodos from '../hooks/useTodos';
import useUser from '../hooks/useUser';
import { createTodo } from '../utils/utils';

const TodoApp = () => {
  const { todos, dispatch } = useTodos();
  const { user } = useUser();

  function handleSubmit(title: string) {
    dispatch({
      type: Action.ADD,
      payload: createTodo(title, user.name),
    });
  }

  return (
    <div className='todo-app container'>
      <div className='todo-app__form'>
        <TodoForm mode={Mode.ADD} onSubmit={handleSubmit} />
      </div>
      <TodoList todos={todos} />
    </div>
  );
};

export default TodoApp;
