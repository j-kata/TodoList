interface IconButtonProps {
  icon: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const IconButton = ({
  icon,
  type = 'button',
  disabled = false,
  onClick,
}: IconButtonProps) => {
  return (
    <button disabled={disabled} type={type} onClick={onClick}>
      <span className='material-symbols-outlined'>{icon}</span>
    </button>
  );
};

export default IconButton;
