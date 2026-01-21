import ControlSet from "../molecules/ControlSet";
import ControlPanel from "../organisms/ControlPanel";
import FluidIndicators from "../organisms/FluidIndicators";
import Lcd from "../organisms/Lcd";


const DeviceLayout = () => {
  return (
    <div className="flex gap-10 items-start">
      
      {/* Lateral izquierdo */}
      <div className="flex flex-col justify-start">
        <ControlSet />
      </div>

      {/* Cuerpo del dispositivo */}
      <div className="
        w-370px h-600px
        bg-linear-to-b from-[#5c0c6f] to-white
        rounded-2xl
        flex flex-col
        items-center
        gap-6
        px-4 py-6
        shadow-lg
      ">
        
        {/* Indicadores superiores */}
        <div className="w-full flex justify-center">
          <FluidIndicators />
        </div>

        {/* Pantalla */}
        <div className="flex justify-center">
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

