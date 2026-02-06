import { useDevice } from "@/contexts/DeviceContext";

const Close = () => {
  const { setClosed } = useDevice();

  return (
    <button
      onClick={() => setClosed(true)}
      className="w-40 h-12
       bg-red-600
       text-white 
       font-bold 
       rounded-md
       shadow-md hover:bg-red-700
       active:scale-95
       active:shadow-inner transition"
    >
      Close Lever
    </button>
  );
};

export default Close;
