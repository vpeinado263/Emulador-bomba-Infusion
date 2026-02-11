import { useDevice } from "@/contexts/DeviceContext";
import LineFlowIndicator from "@/components/atoms/Indicadores/LineFlowIndicator";

const FluidDrop = ({ line = "A" }) => {
  const { lineA, lineB } = useDevice();

  // Obtener estado de la línea específica
  const lineData = line === "A" ? lineA : lineB;
  const isInfusing = lineData.status === "infusing";
  const isPaused = lineData.status === "paused";
  const isCompleted = lineData.status === "completed";
  const isProgrammed = lineData.rate > 0 && lineData.vtbi > 0;

  // Determinar color del LED según estado
  const getLedColor = () => {
    if (isInfusing)
      return "bg-green-500 animate-pulse shadow-lg shadow-green-500/50";
    if (isPaused) return "bg-yellow-500";
    if (isCompleted) return "bg-blue-500";
    if (isProgrammed) return "bg-green-300"; // Programada pero no infundiendo
    return "bg-gray-600";
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Contenedor de la gota con LED CENTRADO */}
      <div className="relative flex items-center justify-center">
        {/* SVG del indicador de flujo */}
        <LineFlowIndicator />

        {/* LED DENTRO de la gota (centro absoluto) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={`
            w-2 h-2 rounded-full 
            transition-all duration-300
            ${getLedColor()}
          `}
          />
        </div>
      </div>
    </div>
  );
};

export default FluidDrop;
