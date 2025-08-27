interface CheckboxProps {
  id: string;
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
}

const Checkbox = ({
  id,
  checked,
  disabled = false,
  onChange,
}: CheckboxProps) => {
  return (
    <input
      type='checkbox'
      name='completed'
      id={id}
      checked={checked}
      disabled={disabled}
      onChange={onChange}
    />
  );
};

export default Checkbox;
