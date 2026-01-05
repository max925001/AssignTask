const Button = ({ children, onClick, type = 'button', size = 'medium', variant = 'primary' }) => {
  const sizes = {
    small: 'px-2 py-1 text-sm',
    medium: 'px-4 py-2',
  };
  const variants = {
    primary: 'bg-(--accent-primary) text-white hover:opacity-90',
    success: 'bg-(--accent-success) text-white hover:opacity-90',
    warning: 'bg-(--accent-warning) text-white hover:opacity-90',
    danger: 'bg-(--accent-danger) text-white hover:opacity-90',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-md transition ${sizes[size]} ${variants[variant]}`}
    >
      {children}
    </button>
  );
};

export default Button;