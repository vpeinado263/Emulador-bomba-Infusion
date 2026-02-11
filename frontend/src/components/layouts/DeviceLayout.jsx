import ControlSet from "@/components/molecules/ControlSet";
import ControlPanel from "@/components/organisms/ControlPanel";
import FluidIndicators from "@/components/organisms/FluidIndicators";
import Lcd from "@/components/organisms/Lcd";
import { useDevice } from "@/contexts/DeviceContext";

const DeviceLayout = () => {
  const { isOn } = useDevice();

  return (
    <div className="flex gap-6 items-start p-6 bg-white">
      {/* Lateral izquierdo - Botones físicos */}
      <div className="flex flex-col justify-start">
        <ControlSet />
      </div>

      {/* Cuerpo principal del dispositivo */}
      <div
        className={`
        device-gradient
        rounded-3xl
        flex flex-col
        items-center
        gap-2
        px-8 py-5
        shadow-2xl shadow-purple-900/40
        border border-gray-700
        ${!isOn ? "opacity-100 grayscale-10" : ""}
        transition-all duration-500
        w-full max-w-4xl
        min-h-162.5
        relative
        overflow-hidden
      `}
      >
        {/* Efecto de brillo/metálico */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-white/40 to-transparent"></div>

        {/* Indicadores de fluido superiores */}
        <div>
          <FluidIndicators />
        </div>

        {/* Separador visual */}
        <div className="w-full h-1 bg-linear-to-r from-transparent via-white/10 to-transparent"></div>

        {/* Marco de la pantalla */}
        <div>
          <Lcd />
        </div>

        {/* Separador visual */}
        <div className="w-full h-1 bg-linear-to-r from-transparent via-white/10 to-transparent"></div>

        {/* Panel de control inferior */}
        <div>
          <ControlPanel />
        </div>
      </div>
    </div>
  );
};

export default DeviceLayout;
