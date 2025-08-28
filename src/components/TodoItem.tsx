import { useState } from 'react';
import type { Todo } from '../types/Todo';
import TodoItemView from './TodoItemView';
import useUser from '../hooks/useUser';
import TodoItemEdit from './TodoItemEdit';
import useTodos from '../hooks/useTodos';
import { Action } from '../types/Constants';
import { localDate } from '../utils/todos';

interface TodoItemProps {
  item: Todo;
  index: number;
  total: number;
  onMove: () => void;
}
const TodoItem = ({ item, index, total, onMove }: TodoItemProps) => {
  const [isEdited, setIsEdited] = useState<boolean>(false);
  const { user } = useUser();
  const { dispatch } = useTodos();

  const hasRight = user.name === item.userName;

  const handleComplete = () => {
    dispatch({
      type: Action.EDIT,
      payload: { ...item, completed: !item.completed },
    });
  };

  const handleDelete = () =>
    dispatch({ type: Action.DELETE, payload: item.uuid });

  const handleMoveUp = () => {
    onMove();
    dispatch({ type: Action.MOVE_UP, payload: item.uuid });
  };

  const handleMoveDown = () => {
    onMove();
    dispatch({ type: Action.MOVE_DOWN, payload: item.uuid });
  };

  const handleSubmit = (title: string) => {
    dispatch({ type: Action.EDIT, payload: { ...item, title } });
    setIsEdited(false);
  };

  return (
    <li className={`todo-item ${hasRight ? 'todo-item--editable' : ''} `}>
      <span className='todo-item__meta'>
        {item.userName} | {localDate(item.date)}
      </span>
      <div className='todo-item__body'>
        {isEdited ? (
          <TodoItemEdit
            item={item}
            onComplete={handleComplete}
            onSubmit={handleSubmit}
            onCancel={() => setIsEdited(false)}
          />
        ) : (
          <TodoItemView
            item={item}
            index={index}
            total={total}
            editable={hasRight}
            onComplete={handleComplete}
            onEdit={() => setIsEdited(true)}
            onDelete={handleDelete}
            onMoveUp={handleMoveUp}
            onMoveDown={handleMoveDown}
          />
        )}
      </div>
    </li>
  );
};

export default TodoItem;
