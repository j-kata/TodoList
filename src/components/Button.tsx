interface ButtonProps {
  icon?: string;
  text?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const Button = ({
  icon,
  text,
  type = 'button',
  disabled = false,
  className = '',
  onClick,
}: ButtonProps) => {
  return (
    <button
      disabled={disabled}
      type={type}
      onClick={onClick}
      className={`btn ${className}`}
    >
      {icon && <span className='material-symbols-outlined'>{icon}</span>}
      {text}
    </button>
  );
};

export default Button;
