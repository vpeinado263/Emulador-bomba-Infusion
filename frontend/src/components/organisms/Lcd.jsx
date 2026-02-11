import { useDevice } from "@/contexts/DeviceContext";
import { useSoftkeys } from "@/contexts/SoftkeysContext";
import StatusRegion from "@/components/molecules/StatusRegion";
import WorkingRegion from "@/components/molecules/WorkingRegion";
import MessageRegion from "@/components/molecules/MessageRegion";
import SoftkeysGroup from "@/components/molecules/SoftkeysGroup";
import { useEffect, useState } from "react";

const Lcd = () => {
  const { isOn, loading, shuttingDown, step } = useDevice();
  const { state } = useSoftkeys();
  const [bootProgress, setBootProgress] = useState(0);

  // Efecto para progreso de arranque
  useEffect(() => {
    if (loading) {
      const interval = setInterval(() => {
        setBootProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 10;
        });
      }, 300);

      return () => clearInterval(interval);
    } else {
      setBootProgress(0);
    }
  }, [loading]);

  // ========== PANTALLA DE INICIO/APAGADO ==========
  if (!isOn || loading) {
    return (
      <div
        className="
        screen-gradient
        rounded-lg
        p-8 
        min-h-100 
        flex flex-col 
        justify-center 
        items-center
        medical-text
        relative
        crt-effect
      "
      >
        <div className="text-center space-y-6">
          {loading ? (
            <>
              {/* Logo/Icono de arranque */}
              <div className="relative">
                <div className="text-5xl animate-pulse mb-2 opacity-80"></div>
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-green-600 rounded-full animate-ping"></div>
              </div>

              {/* Título */}
              <div className="text-2xl font-bold tracking-wider"></div>
              <div className="text-sm opacity-80"></div>

              {/* Barra de progreso */}
              <div className="w-64 mx-auto mt-6">
                <div className="flex justify-between text-xs opacity-70 mb-1">
                  <span></span>
                  <span>{bootProgress}</span>
                </div>
                <div className="h-2 bg-gray-800/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-700 transition-all duration-300"
                    style={{ width: `${bootProgress}%` }}
                  />
                </div>
              </div>

              {/* Mensaje */}
              <div className="text-sm opacity-70 mt-4"></div>
            </>
          ) : (
            <>
              {/* Pantalla apagada */}
              <div className="text-5xl opacity-50 mb-4"></div>
              <div className="text-xl font-bold opacity-70"></div>
              <div className="text-sm opacity-60 mt-2">
                Presione ON/OFF para encender
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  // ========== DETERMINAR VARIANTES ==========
  const getStatusVariant = () => {
    if (step === 5) return "infusing";
    if (step >= 3) return "active";
    return "setup";
  };

  const getWorkingVariant = () => {
    switch (state.currentScreen) {
      case "therapy_selection":
        return "therapy";
      case "programming":
        return "programming";
      case "options_menu":
        return "options";
      case "confirmation":
        return "confirmation";
      default:
        return step >= 3 ? "infusing" : "setup";
    }
  };

  // ========== PANTALLA LCD OPERATIVA ==========
  return (
    <div
      className="
      screen-gradient
      medical-text
      font-mono 
      rounded-lg
      border-2 
      border-gray-700 
      shadow-inner
      overflow-hidden
      min-h-105
      flex flex-col
      relative
      crt-effect
    "
    >
      {/* REGIÓN SUPERIOR - Estado del sistema */}
      <div className="border-b border-gray-600/50 p-3">
        <StatusRegion variant={getStatusVariant()} />
      </div>

      {/* REGIÓN PRINCIPAL - Trabajo/Programación */}
      <div className="grow p-4 flex flex-col">
        <div className="grow rounded p-4">
          <WorkingRegion
            variant={getWorkingVariant()}
            screen={state.currentScreen}
            selectedLine={state.screenData.selectedLine}
          />
        </div>
      </div>

      {/* REGIÓN INFERIOR */}
      <div className="border-t border-gray-600/50">
        {/* Mensaje contextual */}
        <div className="px-3 pt-2 min-h-10">
          {shuttingDown && (
            <div className="text-center text-sm animate-pulse font-bold"></div>
          )}

          {state.screenData.showConfirmation && (
            <div className="text-center text-sm font-bold">
              ⚠️ {state.screenData.confirmationMessage}
            </div>
          )}
        </div>

        {/* Barra de mensajes y batería (5% de altura) */}
        <div className="h-7">
          <MessageRegion />
        </div>

        {/* SOFTKEYS */}
        <div className="px-3 py-2">
          <SoftkeysGroup />
        </div>

        {/* Indicador de estado */}
        <div className="text-center text-xs opacity-70 pb-2">
          {state.currentScreen === "main_delivery" && "Pantalla Principal"}
          {state.currentScreen === "programming" && "Modo Programación"}
          {state.currentScreen === "therapy_selection" &&
            "Selección de Terapia"}
          {state.currentScreen === "options_menu" && "Menú de Opciones"}
        </div>
      </div>
    </div>
  );
};

export default Lcd;
