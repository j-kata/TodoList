import type { Todo } from '../types/Todo';
import type { User } from '../types/User';

interface TodoItemInterface {
  user: User;
  item: Todo;
}
const TodoItem = ({ user, item }: TodoItemInterface) => {
  const hasRight = user.name == item.userName;

  return (
    <li className='todo-item'>
      <span className='todo-item__meta'>
        {item.userName} | {new Date(item.date).toLocaleDateString('sv-SE')}
      </span>
      <div className='todo-item__body'>
        <div className='todo-item__info'>
          <input
            type='checkbox'
            name='completed'
            id={`${item.uuid}_completed`}
            checked={item.completed}
            readOnly={!hasRight}
          />
          <label htmlFor={`${item.uuid}_completed`}>{item.title}</label>
        </div>
        {hasRight && (
          <div className='todo-item__ctrls'>
            <button type='button'>
              <span className='material-symbols-outlined'>edit</span>
            </button>
            <button type='button'>
              <span className='material-symbols-outlined'>delete</span>
            </button>
          </div>
        )}
      </div>
    </li>
  );
};

export default TodoItem;
