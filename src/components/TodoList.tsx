import type { Todo } from '../types/Todo';
import TodoItem from './TodoItem';

const TodoList = ({ todos }: { todos: Todo[] }) => {
  return (
    <ul className='todo-list'>
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.uuid}
          item={todo}
          index={index}
          total={todos.length}
        />
      ))}
    </ul>
  );
};

export default TodoList;
