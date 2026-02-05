const StatusLabel = ({ children, flex = 1, className = "" }) => (
  <div
    className={`
      bg-green-300 
      border border-green-600 
      text-black text-xs 
      h-8 
      flex-${flex}
      flex justify-center items-center
      ${className}
    `}
  >
    {children || ""}
  </div>
);
export default StatusLabel;
