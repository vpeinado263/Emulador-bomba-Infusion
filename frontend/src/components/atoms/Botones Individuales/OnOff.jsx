import { useDevice } from "@/contexts/DeviceContext";
import { useState } from "react";

const OnOff = () => {
  const { togglePower, isOn, step } = useDevice();
  const [isShuttingDown, setIsShuttingDown] = useState(false);

  const handleClick = () => {
    // Si está infusionando (step 3), no permitir apagar según el manual
    if (isOn && step === 3) {
      // Mostrar feedback visual pero no apagar
      // Podríamos agregar un pequeño shake animation
      return;
    }
    
    // Si está apagando, mostrar feedback visual
    if (isOn && !isShuttingDown) {
      setIsShuttingDown(true);
      
      // Simular los 5 segundos de espera para el doble pitido
      setTimeout(() => {
        setIsShuttingDown(false);
      }, 5000);
    }
    
    togglePower();
  };

  // Determinar estilo según estado
  const getButtonStyle = () => {
    if (isShuttingDown) {
      return "bg-yellow-500 animate-pulse text-white";
    }
    if (isOn && step === 3) {
      return "bg-yellow-400 opacity-50 cursor-not-allowed";
    }
    return "bg-yellow-400 hover:bg-yellow-600 text-blue-950";
  };

  // Determinar texto según estado
  const getButtonText = () => {
    if (isShuttingDown) return "APAGANDO...";
    return "ON/OFF";
  };

  return (
    <button
      onClick={handleClick}
      disabled={isOn && step === 3}
      className={`rounded-full font-bold w-18 h-8 text-sm transition-all ${getButtonStyle()} ${
        isOn && step === 3 ? "" : "hover:scale-105 active:scale-95"
      }`}
      title={isOn && step === 3 ? "Detenga la infusión antes de apagar" : ""}
    >
      {getButtonText()}
    </button>
  );
};

export default OnOff;
