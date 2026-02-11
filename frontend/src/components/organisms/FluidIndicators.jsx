// frontend/src/components/organisms/FluidIndicators.jsx
import { useDevice } from "@/contexts/DeviceContext";
import FluidDrop from "@/components/molecules/FluidDrop";

const FluidIndicators = () => {
  const { lineA, lineB } = useDevice();

  return (
    <div className="flex items-center justify-center space-x-45">
      {/* Indicador Línea A */}
      <div className="flex flex-col items-center">
        <FluidDrop line="A" />
        {/* Tasa pequeña debajo (solo si está activa) */}
        {lineA.rate > 0 && (
          <span className="text-[10px] text-gray-500 mt-0.5">
            {lineA.rate.toFixed(1)} mL/h
          </span>
        )}
      </div>

      {/* Indicador Línea B */}
      <div className="flex flex-col items-center">
        <FluidDrop line="B" />
        {/* Tasa pequeña debajo (solo si está activa) */}
        {lineB.rate > 0 && (
          <span className="text-[10px] text-gray-500 mt-0.5">
            {lineB.rate.toFixed(1)} mL/h
          </span>
        )}
      </div>
    </div>
  );
};

export default FluidIndicators;
