const ScreenLayout = ({ children }) => {
  return (
    <div className="w-72 h-70 bg-green-200 flex flex-col justify-between rounded-md">
      {children}
    </div>
  );
};

export default ScreenLayout;
