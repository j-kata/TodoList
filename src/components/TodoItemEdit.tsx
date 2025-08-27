import { Mode } from '../types/Constants';
import type { Todo } from '../types/Todo';
import Checkbox from './Checkbox';
import TodoForm from './TodoForm';

interface TodoItemEditProps {
  item: Todo;
  onComplete: () => void;
  onSubmit: (value: string) => void;
  onCancel: () => void;
}
const TodoItemEdit = ({
  item,
  onComplete,
  onSubmit,
  onCancel,
}: TodoItemEditProps) => {
  return (
    <>
      <Checkbox
        id={`${item.uuid}_completed`}
        checked={item.completed}
        onChange={onComplete}
      />
      <TodoForm
        mode={Mode.EDIT}
        initialTitle={item.title}
        onSubmit={onSubmit}
        onCancel={onCancel}
      />
    </>
  );
};

export default TodoItemEdit;
