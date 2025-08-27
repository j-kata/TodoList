interface CheckboxProps {
  id: string;
  name: string;
  checked: boolean;
  disabled: boolean;
  onChange: () => void;
}

const Checkbox = ({ id, name, checked, disabled, onChange }: CheckboxProps) => {
  return (
    <input
      type='checkbox'
      name={name}
      id={id}
      checked={checked}
      disabled={disabled}
      onChange={onChange}
    />
  );
};

export default Checkbox;
