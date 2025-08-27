import { useState } from 'react';
import Button from './Button';
import { Mode } from '../types/Constants';

interface TodoFormProps {
  mode: Mode;
  initialTitle?: string;
  onSubmit: (value: string) => void;
  onCancel?: () => void;
}

const TodoForm = ({
  mode,
  initialTitle = '',
  onSubmit,
  onCancel,
}: TodoFormProps) => {
  const [draft, setDraft] = useState<string>(initialTitle);
  const isDisabled = draft?.length == 0;

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setDraft(e.target.value);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isDisabled) return;

    onSubmit(draft);
    setDraft('');
  }

  return (
    <form className='todo-form' onSubmit={handleSubmit}>
      <input type='text' value={draft} onChange={handleChange} autoFocus />
      {mode == Mode.ADD ? (
        <Button
          type='submit'
          text='Add'
          disabled={isDisabled}
          className='btn--primary'
        />
      ) : (
        <div className='btn-group'>
          <Button icon='check' type='submit' disabled={isDisabled} />
          <Button icon='cancel' onClick={onCancel} />
        </div>
      )}
    </form>
  );
};

export default TodoForm;
