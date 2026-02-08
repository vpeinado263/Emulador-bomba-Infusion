import { useDevice } from "@/contexts/DeviceContext";
import { useState, useEffect } from "react";

const Silence = () => {
  const { 
    alarms, 
    setAlarms, 
    alarmSilenced, 
    silenceAlarm,
    lineA,
    setLineA,
    isOn,
    loading,
    shuttingDown
  } = useDevice();

  const [isFlashing, setIsFlashing] = useState(false);
  const [activeAlarm, setActiveAlarm] = useState(null);

   // Encontrar la alarma audible más crítica
   useEffect(() => {
    const audibleAlarms = alarms.filter(alarm => 
      alarm.priority === 'CRITICAL' || alarm.priority === 'WARNING'
    );
    
    if (audibleAlarms.length > 0) {
      setActiveAlarm(audibleAlarms[0]);
      
      // NOTA: El mensaje "Line A VTBI complete" parpadea
      if (audibleAlarms[0].id === 'INFUSION_COMPLETE') {
        setIsFlashing(true);
      }
    } else {
      setActiveAlarm(null);
      setIsFlashing(false);
    }
  }, [alarms]);

  // Controlar parpadeo para alarma de VTBI completado
  useEffect(() => {
    let flashInterval;
    
    if (isFlashing) {
      flashInterval = setInterval(() => {
        setIsFlashing(prev => !prev);
      }, 500); // Parpadeo cada 500ms
    }
    
    return () => {
      if (flashInterval) clearInterval(flashInterval);
    };
  }, [isFlashing]);

  const handleSilence = () => {
    if (!isOn || loading || shuttingDown) {
      return;
    }

    // Silenciar alarma actual
    silenceAlarm();
    
    // Si es alarma de VTBI completado, aplicar KVO según manual
    if (activeAlarm && activeAlarm.id === 'INFUSION_COMPLETE') {
      // NOTA: Cambiar a tasa KVO de 1.0 mL/h o menos
      const kvoRate = Math.min(lineA.rate, 1.0);
      
      setLineA(prev => ({
        ...prev,
        rate: kvoRate,
        status: 'kvo', // Nuevo estado para KVO
        kvoActive: true
      }));
      
      // NOTA: Si se seleccionó "Continue Rate", mantener tasa original
      // Esto sería una configuración del usuario
    }
  };

  // Determinar si el botón debe estar activo
  const isButtonActive = () => {
    if (!isOn || loading || shuttingDown) return false;
    
    // Solo activo si hay alarmas audibles
    return alarms.length > 0 && !alarmSilenced;
  };

  const getTooltip = () => {
    if (!isOn) return "Dispositivo apagado";
    if (loading) return "Auto-pruebas en progreso";
    if (shuttingDown) return "Dispositivo apagándose";
    
    if (alarmSilenced) {
      return "Alarma silenciada por 2 minutos";
    }
    
    if (activeAlarm) {
      return `Silenciar alarma: ${activeAlarm.message}`;
    }
    
    return "Sin alarmas activas";
  };

  // Determinar color del botón según estado
  const getButtonColor = () => {
    if (!isButtonActive()) {
      return "bg-gray-400 hover:bg-gray-500";
    }
    
    if (activeAlarm?.priority === 'CRITICAL') {
      return "bg-red-600 hover:bg-red-700";
    }
    
    if (activeAlarm?.priority === 'WARNING') {
      return "bg-yellow-600 hover:bg-yellow-700";
    }
    
    return "bg-blue-600 hover:bg-blue-700";
  };

  return (
    <div className="relative">
      <button 
      onClick={handleSilence}
      disabled={!isButtonActive()}
      className={`
      bg-white  
      hover:bg-gray-300 
      text-blue-950 
      rounded-full 
      font-bold w-16 h-8 text-sm
      ${!isButtonActive() ? 'cursor-not-allowed' : ''}`}
      title={getTooltip()}
      >
      SILENCE
    </button>
     {/* Indicador de alarma activa */}
     {isButtonActive() && !alarmSilenced && (
        <div className="absolute -top-1 -right-1">
          <div className="relative">
            <div className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-red-400 opacity-75"></div>
            <div className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></div>
          </div>
        </div>
      )}

      {/* Indicador de alarma silenciada */}
      {alarmSilenced && (
        <div className="absolute -top-1 -right-1">
          <div className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500">
            <div className="text-xs text-black font-bold absolute inset-0 flex items-center justify-center">
              !
            </div>
          </div>
        </div>
      )}

      {/* Mensaje de VTBI completado parpadeante (según manual) */}
      {activeAlarm?.id === 'INFUSION_COMPLETE' && isFlashing && (
        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
          <div className="bg-green-900 text-green-300 px-2 py-1 rounded text-xs font-bold animate-pulse">
            ⚠️ Línea A VTBI completado
          </div>
        </div>
      )}
    </div>
  );
};

export default Silence;
