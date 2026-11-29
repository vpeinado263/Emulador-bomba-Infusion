import { useDevice } from "@/contexts/DeviceContext";
import { useSoftkeys } from "@/contexts/SoftkeysContext";
import StatusRegion from "@/components/molecules/StatusRegion";
import WorkingRegion from "@/components/molecules/WorkingRegion";
import MessageRegion from "@/components/molecules/MessageRegion";
import SoftkeysGroup from "@/components/molecules/SoftkeysGroup";

const Lcd = () => {
  const { isOn, loading, step } = useDevice();
  const { state } = useSoftkeys();

  // ========== PANTALLA DE INICIO/APAGADO ==========
  if (!isOn || loading) {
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
        min-h-105
        flex flex-col
        relative
        crt-effect
      "
      >
        {/* REGIÓN SUPERIOR - Vacía */}
        <div className="border-b border-gray-600/50 p-3">
          <StatusRegion variant="off" />
        </div>

        {/* REGIÓN PRINCIPAL - Vacía con indicador de estado */}
        <div className="grow p-10 flex flex-col items-center justify-center">
          {loading ? (
            <div className="text-center space-y-4">
            </div>
          ) : (
            <div className="text-center space-y-4">
              <div className="text-5xl opacity-30 mb-4"></div>
              <div className="text-xl font-bold opacity-50"></div>
              <div className="text-sm opacity-40"></div>
            </div>
          )}
        </div>
        <div>
        {/* Barra de mensajes y batería */}
        <div>
          <MessageRegion variant="on" />
        </div>
      </div>
        <div>
          <SoftkeysGroup variant="off" />
        </div>
      </div>
    );
  }

  // ========== DETERMINAR VARIANTES ==========
  const getStatusVariant = () => {
    if (step === 5) return "";
    if (step >= 3) return "";
    return "";
  };

  const getWorkingVariant = () => {
    switch (state.currentScreen) {
      case "":
        return "";
      case "":
        return "";
      case "":
        return "";
      case "":
        return "";
      default:
        return step >= 3 ? "" : "";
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
        <WorkingRegion
          variant={getWorkingVariant()}
          screen={state.currentScreen}
          selectedLine={state.screenData.selectedLine}
        />
      </div>
      <div>
        {/* Barra de mensajes y batería */}
        <div>
          <MessageRegion />
        </div>
      </div>

      {/* SOFTKEYS */}
      <div>
        <SoftkeysGroup />
      </div>
    </div>
  );
};

export default Lcd;