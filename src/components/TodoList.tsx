import type { Direction } from '../types/Direction';
import type { Todo } from '../types/Todo';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onEdit: (todo: Todo) => void;
  onDelete: (uuid: string) => void;
  onMove: (uuid: string, dir: Direction) => void;
}

const TodoList = ({ todos, onEdit, onDelete, onMove }: TodoListProps) => {
  return (
    <ul className='todo-list'>
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.uuid}
          item={todo}
          index={index}
          total={todos.length}
          onEdit={onEdit}
          onDelete={() => onDelete(todo.uuid)}
          onMove={(dir: Direction) => onMove(todo.uuid, dir)}
        />
      ))}
    </ul>
  );
};

export default TodoList;
