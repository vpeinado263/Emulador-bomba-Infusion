import { useDevice } from "@/contexts/DeviceContext";

const OnOff = () => {
  const { 
    togglePower, 
    isOn, 
    shuttingDown, 
    loading,
    lineA,
    lineB 
  } = useDevice();

  const handleClick = () => {
    // No hacer nada si está en proceso
    if (shuttingDown || loading) {
      return;
    }
    
    // Verificar si hay infusiones activas para apagar
    if (isOn) {
      const hasActiveInfusions = 
        lineA.status === 'infusing' || 
        lineB.status === 'infusing';
      
      if (hasActiveInfusions) {
        // El manual dice que NO se puede apagar con infusiones activas
        // La advertencia ya se muestra en el togglePower
        console.log("No se puede apagar con infusiones activas");
      }
    }
    
    togglePower();
  };

  // Determinar clase CSS según estado
  const getButtonClass = () => {
    let baseClass = "bg-yellow-400 hover:bg-yellow-600 text-blue-950 rounded-full font-bold w-18 h-8 text-sm transition-all duration-200 ";
    
    if (shuttingDown) {
      return baseClass + "opacity-50 cursor-not-allowed animate-pulse";
    }
    
    if (loading) {
      return baseClass + "opacity-50 cursor-wait";
    }
    
    if (isOn) {
      return baseClass + "shadow-lg shadow-yellow-500/50";
    }
    
    return baseClass;
  };

  return (
    <button
      onClick={handleClick}
      disabled={shuttingDown || loading}
      className={getButtonClass()}
      title={
        shuttingDown ? "Esperando doble pitido de confirmación (5 segundos)" :
        loading ? "Auto-pruebas del sistema en progreso" :
        isOn ? "Apagar dispositivo" : "Encender dispositivo"
      }
    >
      ON/OFF
    </button>
  );
};

export default OnOff;