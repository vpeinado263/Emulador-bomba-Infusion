import { useDevice } from "@/contexts/DeviceContext";

const Start = () => {
  const { 
    startInfusion, 
    isOn, 
    loading, 
    shuttingDown,
    lineA,
    lineB
  } = useDevice();

  const handleStart = () => {
    if (!isOn || loading || shuttingDown) {
      return; // Dispositivo no operativo
    }

    // Según el manual: START comienza la infusión Y confirma programación
    startInfusion('A');
    
    // Si la línea B está programada y es concurrente, también iniciarla
    if (lineB.status === 'primed' && lineB.mode === 'concurrent') {
      startInfusion('B');
    }
  };

  // Determinar si el botón debe estar activo
  const isButtonActive = () => {
    if (!isOn || loading || shuttingDown) return false;
    
    // Puede iniciar si:
    // 1. Línea A está programada pero no infundiendo
    // 2. O si está en pausa puede reanudar
    const canStartLineA = 
      (lineA.status === 'primed' || lineA.status === 'paused') && 
      lineA.rate > 0 && 
      lineA.vtbi > 0;
    
    return canStartLineA;
  };

  // Determinar tooltip según estado
  const getTooltip = () => {
    if (!isOn) return "Dispositivo apagado";
    if (loading) return "Auto-pruebas en progreso";
    if (shuttingDown) return "Dispositivo apagándose";
    
    if (lineA.status === 'infusing') {
      return "Infusión en curso - Presione para pausar (usando STOP)";
    }
    
    if (lineA.status === 'primed') {
      return "Comenzar infusión y confirmar programación";
    }
    
    if (lineA.status === 'paused') {
      return "Reanudar infusión";
    }
    
    return "Programe primero la infusión";
  };


  return (
    <button
      onClick={handleStart}
      disabled={!isButtonActive()}
      className={"bg-green-700  hover:bg-green-900 text-blue-950 rounded-full font-bold w-18 h-8 text-sm"}
      title={getTooltip()}
    >
      START
    </button>
  );
};

export default Start;
