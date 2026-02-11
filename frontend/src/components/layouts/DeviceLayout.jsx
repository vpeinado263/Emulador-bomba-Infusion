import ControlSet from "@/components/molecules/ControlSet";
import ControlPanel from "@/components/organisms/ControlPanel";
import FluidIndicators from "@/components/organisms/FluidIndicators";
import Lcd from "@/components/organisms/Lcd";
import { useDevice } from "@/contexts/DeviceContext";

const DeviceLayout = () => {
  const { isOn } = useDevice();

  return (
    <div className="flex gap-4 items-start">
      {/* Lateral izquierdo */}
      <div className="flex flex-col justify-start">
        <ControlSet />
      </div>

      {/* Cuerpo del dispositivo */}
      <div
        className={`
        bg-linear-to-b from-purple-900 to-gray-300
        rounded-2xl
        flex flex-col
        items-center
        gap-6
        px-6 py-8
        shadow-2xl
        border-2 border-gray-700
        ${!isOn ? 'opacity-80' : ''}
        transition-all duration-300
      `}
      >
        {/* Indicadores superiores */}
        <div className="w-full flex justify-center">
          <FluidIndicators />
        </div>

        {/* Pantalla */}
        <div className="flex flex-col items-center">
          <Lcd />
        </div>

        {/* Panel inferior */}
        <div className="w-full mt-auto">
          <ControlPanel />
        </div>
      </div>
    </div>
  );
};

export default DeviceLayout;
