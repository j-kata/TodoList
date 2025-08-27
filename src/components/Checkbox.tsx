interface CheckboxProps {
  id: string;
  name: string;
  checked: boolean;
  disabled: boolean;
  onChange: (checked: boolean) => void;
}

const Checkbox = ({ id, name, checked, disabled, onChange }: CheckboxProps) => {
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    onChange(e.target.checked);
  }

  return (
    <input
      type='checkbox'
      name={name}
      id={id}
      checked={checked}
      disabled={disabled}
      onChange={handleChange}
    />
  );
};

export default Checkbox;
