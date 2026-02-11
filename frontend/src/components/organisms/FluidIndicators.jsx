import { useDevice } from "@/contexts/DeviceContext";
import FluidDrop from "@/components/molecules/FluidDrop";

const FluidIndicators = () => {
  const { lineA, lineB } = useDevice();

  return (
    <div className="flex items-center justify-between w-full px-6">
      {/* Línea A - EXTREMO IZQUIERDO */}
      <div className="flex flex-col items-center">
        <FluidDrop line="A" />
        {lineA.rate > 0 && (
          <span className="text-[10px] text-gray-400 mt-1">
            {lineA.rate.toFixed(1)}
          </span>
        )}
      </div>

      {/* Línea B - EXTREMO DERECHO */}
      <div className="flex flex-col items-center">
        <FluidDrop line="B" />
        {lineB.rate > 0 && (
          <span className="text-[10px] text-gray-400 mt-1">
            {lineB.rate.toFixed(1)}
          </span>
        )}
      </div>
    </div>
  );
};

export default FluidIndicators;
