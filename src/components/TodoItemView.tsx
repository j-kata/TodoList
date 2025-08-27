import type { Todo } from '../types/Todo';
import IconButton from './IconButton';

interface TodoItemViewProps {
  item: Todo;
  labelFor: string;
  editable: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

const TodoItemView = ({
  item,
  labelFor,
  editable,
  onEdit,
  onDelete,
}: TodoItemViewProps) => {
  return (
    <>
      <label htmlFor={labelFor}>{item.title}</label>
      {editable && (
        <div className='todo-item__ctrls'>
          <IconButton icon='edit' onClick={onEdit} />
          <IconButton icon='delete' onClick={onDelete} />
        </div>
      )}
    </>
  );
};

export default TodoItemView;
