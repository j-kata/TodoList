import type { Todo } from '../types/Todo';
import Button from './Button';
import Checkbox from './Checkbox';

interface TodoItemViewProps {
  item: Todo;
  editable: boolean;
  index: number;
  total: number;
  onComplete: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}

const TodoItemView = ({
  item,
  editable,
  index,
  total,
  onComplete,
  onEdit,
  onDelete,
  onMoveDown,
  onMoveUp,
}: TodoItemViewProps) => {
  const checkId = `${item.uuid}_completed`;
  return (
    <>
      <Checkbox
        id={checkId}
        checked={item.completed}
        disabled={!editable}
        onChange={onComplete}
      />
      <label htmlFor={checkId}>{item.title}</label>
      <div className='btn-group'>
        {editable && (
          <>
            <Button icon='edit' onClick={onEdit} />
            <Button icon='delete' onClick={onDelete} />
          </>
        )}
        <>
          <Button
            icon='arrow_upward'
            disabled={index === 0}
            onClick={onMoveUp}
          />
          <Button
            icon='arrow_downward'
            disabled={index === total - 1}
            onClick={onMoveDown}
          />
        </>
      </div>
    </>
  );
};

export default TodoItemView;
