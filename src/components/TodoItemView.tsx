import { Direction } from '../types/Constants';
import type { Todo } from '../types/Todo';
import Button from './Button';
import Checkbox from './Checkbox';

interface TodoItemViewProps {
  item: Todo;
  editable: boolean;
  index: number;
  total: number;
  onCheck: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onMove: (dir: Direction) => void;
}

const TodoItemView = ({
  item,
  editable,
  index,
  total,
  onCheck,
  onEdit,
  onDelete,
  onMove,
}: TodoItemViewProps) => {
  const checkId = `${item.uuid}_completed`;
  return (
    <>
      <Checkbox
        name='completed'
        id={checkId}
        checked={item.completed}
        disabled={!editable}
        onChange={onCheck}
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
            onClick={() => onMove(Direction.UP)}
          />
          <Button
            icon='arrow_downward'
            disabled={index === total - 1}
            onClick={() => onMove(Direction.DOWN)}
          />
        </>
      </div>
    </>
  );
};

export default TodoItemView;
