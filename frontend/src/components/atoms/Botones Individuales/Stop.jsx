import { useDevice } from "@/contexts/DeviceContext";
import { useState } from "react";

const Stop = () => {
  const { 
    stopInfusion, 
    isOn, 
    loading, 
    shuttingDown,
    lineA,
    lineB,
    clearAllSettings,
    setLineA,
    setLineB 
  } = useDevice();

  const [showStopOptions, setShowStopOptions] = useState(false);

  const handleStop = () => {
    if (!isOn || loading || shuttingDown) {
      return;
    }

    // Según el manual: STOP puede tener diferentes comportamientos
    if (lineA.status === 'infusing' && lineB.status === 'infusing') {
      // Ambas líneas bombeando - mostrar opciones según soft keys
      setShowStopOptions(true);
      return;
    }
    
    // Detener línea actual (comportamiento básico)
    if (lineA.status === 'infusing') {
      stopInfusion('A');
    } else if (lineB.status === 'infusing') {
      stopInfusion('B');
    }
  };

  const handleStopLineA = () => {
    stopInfusion('A');
    setShowStopOptions(false);
    
    // NOTA del manual: Si V[A] está seleccionado antes de STOP,
    // muestra pantalla de programación
    // En nuestro caso, podríamos cambiar a pantalla de programación
  };

  const handleStopLineB = () => {
    stopInfusion('B');
    setShowStopOptions(false);
  };

  const handleStopBoth = () => {
    stopInfusion('A');
    stopInfusion('B');
    setShowStopOptions(false);
  };

  const handleClearAll = () => {
    // Según manual: Clear ALL settings when changing patients
    if (window.confirm("¿Borrar TODAS las configuraciones? Esto reiniciará la programación.")) {
      clearAllSettings();
      setShowStopOptions(false);
    }
  };

  // Determinar si el botón debe estar activo
  const isButtonActive = () => {
    if (!isOn || loading || shuttingDown) return false;
    
    // Puede detener si alguna línea está infundiendo o pausada
    return lineA.status === 'infusing' || 
           lineB.status === 'infusing' ||
           lineA.status === 'paused' || 
           lineB.status === 'paused';
  };

  const getTooltip = () => {
    if (!isOn) return "Dispositivo apagado";
    if (loading) return "Auto-pruebas en progreso";
    if (shuttingDown) return "Dispositivo apagándose";
    
    const lineAInfusing = lineA.status === 'infusing';
    const lineBInfusing = lineB.status === 'infusing';
    
    if (lineAInfusing && lineBInfusing) {
      return "Ambas líneas bombeando - Presione para opciones";
    } else if (lineAInfusing) {
      return "Detener infusión Línea A";
    } else if (lineBInfusing) {
      return "Detener infusión Línea B";
    } else if (lineA.status === 'paused' || lineB.status === 'paused') {
      return "Infusión pausada";
    }
    
    return "Sin infusiones activas";
  };

  return (
    <div className="relative">
      <button
       onClick={handleStop}
       disabled={!isButtonActive()}
       className={`
       bg-red-600  
       hover:bg-red-900 
       text-blue-950 
       rounded-full font-bold w-18 h-8 text-sm
       ${(lineA.status === 'infusing' || lineB.status === 'infusing') ? 
       'ring-2 ring-red-400 ring-opacity-50' : ''}
       `}
       title={getTooltip()}
      >
        STOP
      </button>
       {/* Modal de opciones para STOP (cuando ambas líneas bombeando) */}
     {showStopOptions && (
        <div className="absolute right-0 mt-2 w-64 bg-gray-800 border border-gray-700 rounded-lg shadow-xl z-50">
          <div className="p-4">
            <div className="text-gray-300 font-bold mb-3">
              Detener infusión:
            </div>
            
            <div className="space-y-2">
              {lineA.status === 'infusing' && (
                <button
                  onClick={handleStopLineA}
                  className="w-full text-left px-3 py-2 bg-blue-900 hover:bg-blue-800 rounded text-white"
                >
                  ⏹️ Detener solo Línea A
                </button>
              )}
              
              {lineB.status === 'infusing' && (
                <button
                  onClick={handleStopLineB}
                  className="w-full text-left px-3 py-2 bg-blue-900 hover:bg-blue-800 rounded text-white"
                >
                  ⏹️ Detener solo Línea B
                </button>
              )}
              
              {(lineA.status === 'infusing' && lineB.status === 'infusing') && (
                <button
                  onClick={handleStopBoth}
                  className="w-full text-left px-3 py-2 bg-red-900 hover:bg-red-800 rounded text-white"
                >
                  ⏹️⏹️ Detener ambas líneas
                </button>
              )}
              
              <div className="border-t border-gray-700 pt-2 mt-2">
                <button
                  onClick={handleClearAll}
                  className="w-full text-left px-3 py-2 bg-yellow-900 hover:bg-yellow-800 rounded text-yellow-200 text-sm"
                >
                  🗑️ Borrar TODAS las configuraciones
                  <div className="text-xs text-yellow-300 mt-1">
                    (Al cambiar de paciente)
                  </div>
                </button>
              </div>
              
              <button
                onClick={() => setShowStopOptions(false)}
                className="w-full text-center px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded text-gray-300 mt-2"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Stop;
