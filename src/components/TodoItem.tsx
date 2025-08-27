import { useState } from 'react';
import type { Todo } from '../types/Todo';
import TodoItemForm from './TodoItemForm';
import Checkbox from './Checkbox';
import TodoItemView from './TodoItemView';
import useUser from '../hooks/useUser';

interface TodoItemInterface {
  item: Todo;
  onEdit: (item: Todo) => void;
  onDelete: (uuid: string) => void;
}
const TodoItem = ({ item, onEdit, onDelete }: TodoItemInterface) => {
  const [isEdited, setIsEdited] = useState<boolean>(false);
  const { user } = useUser();

  const hasRight = user.name == item.userName;

  function handleTitleChanged(title: string) {
    onEdit({ ...item, title });
    setIsEdited(false);
  }

  function handleCheckedChanged(completed: boolean) {
    onEdit({ ...item, completed });
  }

  return (
    <li className='todo-item'>
      <span className='todo-item__meta'>
        {item.userName} | {new Date(item.date).toLocaleDateString('sv-SE')}
      </span>
      <div className='todo-item__body'>
        <Checkbox
          name='completed'
          id={`${item.uuid}_completed`}
          checked={item.completed}
          disabled={!hasRight}
          onChange={handleCheckedChanged}
        />
        {isEdited ? (
          <TodoItemForm
            item={item}
            onSubmit={handleTitleChanged}
            onCancel={() => setIsEdited(false)}
          />
        ) : (
          <TodoItemView
            item={item}
            editable={hasRight}
            onEdit={() => setIsEdited(true)}
            onDelete={() => onDelete(item.uuid)}
          />
        )}
      </div>
    </li>
  );
};

export default TodoItem;
