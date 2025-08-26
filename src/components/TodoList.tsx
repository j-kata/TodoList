import type { Todo } from '../types/Todo';
import type { User } from '../types/User';
import TodoItem from './TodoItem';

interface TodoListProps {
  user: User;
  todos: Todo[];
}

const TodoList = ({ user, todos }: TodoListProps) => {
  return (
    <ul className='todo-list'>
      {todos.map((todo) => (
        <TodoItem user={user} item={todo} key={todo.uuid} />
      ))}
    </ul>
  );
};

export default TodoList;
