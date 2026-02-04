import SoftkeysSelector from "../organisms/SoftkeysSelector";

const SoftkeyLabel = () => {
  return (
    <div>
      <div className="flex justify-between">
      <span className="w-18 h-9 bg-green-200 border border-green-600"></span>
      <span className="w-18 h-9 bg-green-200 border border-green-600"></span>
      <span className="w-18 h-9 bg-green-200 border border-green-600"></span>
      <span className="w-18 h-9 bg-green-200 border border-green-600"></span>
    </div>
    <SoftkeysSelector />
   </div>
    
  );
};

export default SoftkeyLabel;
