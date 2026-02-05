import { useDevice } from "@/contexts/DeviceContext";

const InfusingStep = () => {
  const { rate, volumeInfused, volumeToInfuse } = useDevice();

  return (
    <div className="flex-1 flex flex-col justify-center items-center text-blue-950">
      {/* Tasa */}
      <div className="flex items-center gap-12 mb-3">
        <span className="text-xl">5</span> {/* Mínimo */}
        <div className="flex flex-col items-center leading-tight">
          <span className="text-sm">Rate</span>
          <span className="text-xs">mL/h</span>
        </div>
        <span className="text-xl">{rate.toFixed(1)}</span> {/* Actual */}
      </div>

      {/* Volumen */}
      <div className="flex items-center gap-11 mb-3">
        <span className="text-xl">0</span> {/* Mínimo */}
        <div className="flex flex-col items-center leading-tight">
          <span className="text-sm">VolInf</span>
          <span className="text-xs">mL</span>
        </div>
        <span className="text-xl">{volumeInfused.toFixed(1)}</span>{" "}
        {/* Actual */}
      </div>

      {/* Objetivo */}
      <div className="flex items-center gap-8">
        <span className="text-sm">VTBI: {volumeToInfuse} mL</span>
      </div>
    </div>
  );
};

export default InfusingStep;
