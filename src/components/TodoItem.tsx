import { useState } from 'react';
import type { Todo } from '../types/Todo';
import TodoItemForm from './TodoItemForm';
import Checkbox from './Checkbox';
import TodoItemView from './TodoItemView';
import useUser from '../hooks/useUser';

interface TodoItemProps {
  item: Todo;
  onEdit: (item: Todo) => void;
  onDelete: () => void;
}
const TodoItem = ({ item, onEdit, onDelete }: TodoItemProps) => {
  const [isEdited, setIsEdited] = useState<boolean>(false);
  const { user } = useUser();

  const hasRight = user.name === item.userName;
  const checkId = `${item.uuid}_completed`;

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
        <Checkbox
          name='completed'
          id={checkId}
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
            labelFor={checkId}
            editable={hasRight}
            onEdit={() => setIsEdited(true)}
            onDelete={onDelete}
          />
        )}
      </div>
    </li>
  );
};

export default TodoItem;
