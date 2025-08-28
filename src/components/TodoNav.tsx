import { SortDir, SortMode } from '../types/Constants';
import Button from './Button';

interface TodoNavProps {
  mode: SortMode;
  dir: SortDir;
  onChange: (mode: SortMode) => void;
}

const TodoNav = ({ mode, dir, onChange }: TodoNavProps) => {
  const className = (current: SortMode) => (mode == current ? dir : '');

  return (
    <nav className='todo-nav'>
      <Button
        text='Date'
        className={`btn--transparent ${className(SortMode.DATE)}`}
        onClick={() => onChange(SortMode.DATE)}
      />
      <Button
        text='User'
        className={`btn--transparent ${className(SortMode.NAME)}`}
        onClick={() => onChange(SortMode.NAME)}
      />
    </nav>
  );
};

export default TodoNav;
