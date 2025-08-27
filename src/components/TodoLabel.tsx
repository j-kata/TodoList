import type { Todo } from '../types/Todo';
import Button from './Button';

interface TodoItemViewProps {
  item: Todo;
  labelFor: string;
  editable: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

const TodoLabel = ({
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
        <div className='btn-group'>
          <Button icon='edit' onClick={onEdit} />
          <Button icon='delete' onClick={onDelete} />
        </div>
      )}
    </>
  );
};

export default TodoLabel;
