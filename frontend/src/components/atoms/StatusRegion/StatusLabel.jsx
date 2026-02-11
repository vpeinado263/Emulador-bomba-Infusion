const StatusLabel = ({ children, flex = 1, className = "" }) => (
  <div
    className={`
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
