import { useState } from 'react';
import type { Todo } from '../types/Todo';
import type { User } from '../types/User';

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
        <button type='submit' disabled={isDisabled}>
          <span className='material-symbols-outlined'>check</span>
        </button>
        <button type='button' onClick={handleCancel}>
          <span className='material-symbols-outlined'>cancel</span>
        </button>
      </div>
    </form>
  );
};

export default TodoItemForm;
