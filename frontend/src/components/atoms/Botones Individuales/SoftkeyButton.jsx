const SoftkeyButton = ({ label }) => {
  return (
    <div>
      <div className="flex justify-between">
        <span className="w-18 h-10 bg-green-200 border border-green-600">
          {" "}
          {label}
        </span>
      </div>
      <button className="w-18 h-10 flex items-center justify-center bg-gray-200 hover:bg-gray-300 border">
        <img
          src="/icons/softkeybutton.svg"
          alt="Botón softkey"
          className="w-14 h-8"
          aria-hidden="true"
        />
      </button>
    </div>
  );
};

export default SoftkeyButton;
