import type { Todo } from '../types/Todo';
import type { User } from '../types/User';
import TodoItem from './TodoItem';

interface TodoListProps {
  user: User;
  todos: Todo[];
  onEdit: (todo: Todo) => void;
  onDelete: (uuid: string) => void;
}

const TodoList = ({ user, todos, onEdit, onDelete }: TodoListProps) => {
  return (
    <ul className='todo-list'>
      {todos.map((todo) => (
        <TodoItem
          user={user}
          key={todo.uuid}
          item={todo}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};

export default TodoList;
