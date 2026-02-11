const SoftkeyButton = ({
  label,
  onClick,
  disabled = false,
  active = false,
}) => {
  return (
    <div className="flex flex-col items-center">
      <div
        className={`
          text-xs font-medium mb-1 h-5 flex items-center justify-center
          ${active ? "text-green-400 font-bold" : "text-gray-400"}
          ${disabled ? "text-gray-600" : ""}
        `}
      >
        <span className="w-18 h-10  screen-gradient medical-text border border-green-700">
          {label || ""}
        </span>
      </div>

      <button
        onClick={onClick}
        disabled={disabled}
        className={`
        w-18 h-10 
        flex items-center 
        justify-center 
        bg-gray-200 
        hover:bg-gray-300 
        border
        transition-all duration-150
        active:scale-98
        ${
          disabled
            ? "bg-gray-800 border-gray-700 cursor-not-allowed"
            : active
              ? "bg-gray-300 border-green-500 hover:bg-gray-400"
              : "bg-gray-200 border-gray-400 hover:bg-gray-300"
        }
        `}
        title={label || "Tecla suave"}
        aria-label={`Tecla suave: ${label || "sin función"}`}
      >
        <img
          src="/icons/softkeybutton.svg"
          alt="Botón softkey"
          className={`w-12 h-10 ${active ? "text-gray-800" : "text-gray-600"}`}
          aria-hidden="true"
        />
      </button>
    </div>
  );
};

export default SoftkeyButton;
