import { useState } from 'react';
import type { Todo } from '../types/Todo';
import TodoItemView from './TodoItemView';
import useUser from '../hooks/useUser';
import TodoItemEdit from './TodoItemEdit';
import type { Direction } from '../types/Direction';

interface TodoItemProps {
  item: Todo;
  index: number;
  total: number;
  onEdit: (item: Todo) => void;
  onDelete: () => void;
  onMove: (dir: Direction) => void;
}
const TodoItem = ({
  item,
  index,
  total,
  onEdit,
  onDelete,
  onMove,
}: TodoItemProps) => {
  const [isEdited, setIsEdited] = useState<boolean>(false);
  const { user } = useUser();

  const hasRight = user.name === item.userName;

  function handleTitleChanged(title: string) {
    onEdit({ ...item, title });
    setIsEdited(false);
  }

  function handleCheckedChanged() {
    onEdit({ ...item, completed: !item.completed });
  }

  return (
    <li className={`todo-item ${hasRight ? 'todo-item--editable' : ''} `}>
      <span className='todo-item__meta'>
        {item.userName} | {new Date(item.date).toLocaleDateString('sv-SE')}
      </span>
      <div className='todo-item__body'>
        {isEdited ? (
          <TodoItemEdit
            item={item}
            onCheck={handleCheckedChanged}
            onSubmit={handleTitleChanged}
            onCancel={() => setIsEdited(false)}
          />
        ) : (
          <TodoItemView
            item={item}
            index={index}
            total={total}
            editable={hasRight}
            onCheck={handleCheckedChanged}
            onEdit={() => setIsEdited(true)}
            onDelete={onDelete}
            onMove={onMove}
          />
        )}
      </div>
    </li>
  );
};

export default TodoItem;
