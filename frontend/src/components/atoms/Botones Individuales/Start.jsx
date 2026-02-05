import { useDevice } from "@/contexts/DeviceContext";

const Start = () => {
  const { startInfusion } = useDevice();

  return (
    <button
      onClick={startInfusion}
      className="bg-green-700  hover:bg-green-900 text-blue-950 rounded-full font-bold w-18 h-8 text-sm"
    >
      START
    </button>
  );
};

export default Start;
