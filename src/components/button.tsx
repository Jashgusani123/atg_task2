interface ButtonProps {
  label: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

export const Button = ({
  label,
  type = "button",
  disabled = false,
  onClick,
  className = "",
}: ButtonProps) => {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`
        px-4 py-2 rounded 
        focus:outline-none text-white focus:ring-2 focus:ring-white focus:ring-offset-2
        disabled:bg-zinc-900 disabled:cursor-not-allowed disabled:text-white disabled:hover:bg-gray-800
        transition-all duration-200 cursor-pointer
        ${className}
      `}
    >
      {label}
    </button>
  );
};
