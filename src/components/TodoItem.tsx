import { useState } from 'react';
import type { Todo } from '../types/Todo';
import type { User } from '../types/User';
import TodoItemForm from './TodoItemForm';
import Checkbox from './Checkbox';

interface TodoItemInterface {
  user: User;
  item: Todo;
  onEdit: (item: Todo) => void;
  onDelete: (uuid: string) => void;
}
const TodoItem = ({ user, item, onEdit, onDelete }: TodoItemInterface) => {
  const [isEdited, setIsEdited] = useState<boolean>(false);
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
          <>
            <label htmlFor={`${item.uuid}_completed`}>{item.title}</label>
            {hasRight && (
              <div className='todo-item__ctrls'>
                <button type='button' onClick={() => setIsEdited(true)}>
                  <span className='material-symbols-outlined'>edit</span>
                </button>
                <button type='button' onClick={() => onDelete(item.uuid)}>
                  <span className='material-symbols-outlined'>delete</span>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </li>
  );
};

export default TodoItem;
