import { Mode } from '../types/Constants';
import type { Todo } from '../types/Todo';
import Checkbox from './Checkbox';
import TodoForm from './TodoForm';

interface TodoItemEditProps {
  item: Todo;
  onCheck: () => void;
  onSubmit: (title: string) => void;
  onCancel: () => void;
}
const TodoItemEdit = ({
  item,
  onCheck,
  onSubmit,
  onCancel,
}: TodoItemEditProps) => {
  return (
    <>
      <Checkbox
        name='completed'
        id={`${item.uuid}_completed`}
        checked={item.completed}
        disabled={false}
        onChange={onCheck}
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
