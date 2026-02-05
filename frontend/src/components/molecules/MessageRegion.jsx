import { useDevice } from "@/contexts/DeviceContext";
import BatteryCapacitySymbol from "@atoms/Indicadores/BatteryCapacitySymbol";

const MessageRegion = () => {
  const { alarms, isOn } = useDevice();

  // Si está apagado, mostrar área negra sin contenido
  if (!isOn) {
    return (
      <div className="h-7 bg-black">
      </div>
    );
  }

  // Si está encendido, mostrar normal
  return (
    <div className="h-7 bg-black text-white text-xs flex items-center justify-between px-2">
      <div className="flex-1">
        {alarms.length > 0 ? (
          <span className="text-white animate-pulse">
            {alarms[alarms.length - 1]}
          </span>
        ) : (
          <span>Enter value using keypad</span>
        )}
      </div>
      <div className="flex items-center gap-1">
        <BatteryCapacitySymbol />
      </div>
    </div>
  );
};

export default MessageRegion;