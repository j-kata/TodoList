import type { Todo } from '../types/Todo';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onEdit: (todo: Todo) => void;
  onDelete: (uuid: string) => void;
}

const TodoList = ({ todos, onEdit, onDelete }: TodoListProps) => {
  return (
    <ul className='todo-list'>
      {todos.map((todo) => (
        <TodoItem
          key={todo.uuid}
          item={todo}
          onEdit={onEdit}
          onDelete={() => onDelete(todo.uuid)}
        />
      ))}
    </ul>
  );
};

export default TodoList;
