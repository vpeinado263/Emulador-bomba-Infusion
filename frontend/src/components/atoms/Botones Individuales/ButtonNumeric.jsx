const ButtonNumeric = ({
  label,
  onClick,
  disabled = false,
  size = "normal",
}) => {
  const sizeClasses = {
    normal: "w-9 h-9 text-lg",
    large: "w-20 h-20 text-xl",
    small: "w-10 h-10 text-base",
  };

  const getButtonClass = () => {
    let baseClass =
      "bg-white hover:bg-gray-300 text-blue-950 font-bold rounded-full transition-all duration-150 active:scale-95 ";

    if (label === "CLEAR") {
      return baseClass + "bg-blue-100 hover:bg-blue-200";
    }

    if (label === ".") {
      return baseClass + "bg-blue-100 hover:bg-blue-200 ";
    }

    return baseClass;
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`bg-white hover:bg-gray-300 text-blue-950 font-bold 
      rounded-full  py-2 flex items-center justify-center text-sm
      ${getButtonClass()} 
      ${sizeClasses[size]} 
      `}
      aria-label={`Tecla ${label}`}
    >
      {label}
    </button>
  );
};

export default ButtonNumeric;
