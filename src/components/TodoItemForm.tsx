import { useState } from 'react';
import type { Todo } from '../types/Todo';
import type { User } from '../types/User';
import IconButton from './IconButton';

interface TodoItemFormInterface {
  item: Todo;
  onSubmit: (value: string) => void;
  onCancel: () => void;
}
const TodoItemForm = ({ item, onSubmit, onCancel }: TodoItemFormInterface) => {
  const [draft, setDraft] = useState(item.title);

  const isDisabled = draft.length === 0;

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setDraft(e.target.value);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSubmit(draft);
  }

  function handleCancel() {
    setDraft(item.title);
    onCancel();
  }

  return (
    <form className='todo-item__form' onSubmit={handleSubmit}>
      <input type='text' name='title' value={draft} onChange={handleChange} />

      <div className='todo-item__ctrls'>
        <IconButton icon='check' type='submit' disabled={isDisabled} />
        <IconButton icon='cancel' onClick={handleCancel} />
      </div>
    </form>
  );
};

export default TodoItemForm;
