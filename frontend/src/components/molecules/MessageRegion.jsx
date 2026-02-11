import { useDevice } from "@/contexts/DeviceContext";
import BatteryCapacitySymbol from "@/components/atoms/Indicadores/BatteryCapacitySymbol";

const MessageRegion = () => {
  const { alarms, isOn } = useDevice();

  // Si está apagado, mostrar área negra sin contenido
  if (!isOn) {
    return <div className="h-7 bg-black/20"></div>;
  }

  // Estilo para la barra de mensajes (5% de altura aprox)
  return (
    <div
      className="
      h-8 
      text-xs bg-gray-600
      flex 
      items-center 
      justify-between 
      px-1
      medical-text
      font-medium
    "
    >
      {/* Área de mensajes (95% del ancho) */}
      <div className="flex-1 truncate">
        {alarms.length > 0 ? (
          <span className="animate-pulse font-bold">
            ⚠️ {alarms[alarms.length - 1].message || alarms[alarms.length - 1]}
          </span>
        ) : (
          <span>Ingrese valor usando el teclado</span>
        )}
      </div>

      {/* Indicador de batería (5% del ancho) */}
      <div>
        <BatteryCapacitySymbol />
      </div>
    </div>
  );
};

export default MessageRegion;
