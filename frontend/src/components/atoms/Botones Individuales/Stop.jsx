import { useDevice } from "@/contexts/DeviceContext";

const Stop = () => {
  const { stopInfusion } = useDevice();

  return (
    <button
      onClick={stopInfusion}
      className="bg-red-600  hover:bg-red-900 text-blue-950 rounded-full font-bold w-18 h-8 text-sm"
    >
      STOP
    </button>
  );
};

export default Stop;
