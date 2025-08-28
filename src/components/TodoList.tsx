import type { Todo } from '../types/Todo';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onMove: () => void;
}

const TodoList = ({ todos, onMove }: TodoListProps) => {
  return (
    <ul>
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.uuid}
          item={todo}
          index={index}
          total={todos.length}
          onMove={onMove}
        />
      ))}
    </ul>
  );
};

export default TodoList;
