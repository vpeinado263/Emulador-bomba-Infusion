import { useDevice } from "@/contexts/DeviceContext";

const ChargeIndicator = () => {
  const { isCharging, isOn } = useDevice();

  // Estado del LED según manual
  const isLedOn = isOn && isCharging;

  return (
    <div className="relative w-17.5 h-7.5 flex items-center justify-center">
      {/* SVG de fondo (enchufe) - siempre visible */}
      <img
        src="/icons/enchufe.svg"
        alt="Charge Indicator"
        width={60}
        height={60}
        className="absolute"
      />

      {/* LED - SOLO se enciende cuando carga */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div
          className={`
            w-3 h-3 rounded-full transition-all duration-300
            ${
              isLedOn
                ? "bg-green-500 shadow-lg shadow-green-500/50"
                : "bg-gray-800"
            }
          `}
        />
      </div>
    </div>
  );
};

export default ChargeIndicator;
