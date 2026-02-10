import { useDevice } from "@/contexts/DeviceContext";
import { useSoftkeys } from "@/contexts/SoftkeysContext";
import StatusRegion from "@/components/molecules/StatusRegion";
import WorkingRegion from "@/components/molecules/WorkingRegion";
import MessageRegion from "@/components/molecules/MessageRegion";
import SoftkeysGroup from "@/components/molecules/SoftkeysGroup";
import ScreenLayout from "@/components/layouts/ScreenLayout";

const Lcd = () => {
  const { isOn, loading, shuttingDown, step } = useDevice();
  const { state } = useSoftkeys();

  // Si está apagado o iniciando
  if (!isOn || loading) {
    return (
      <div className="bg-green-300 border-4 border-green-300 rounded-xl p-8 min-h-100 flex flex-col justify-center items-center">
        <div className="text-center">
          {loading ? (
            <>
            <ScreenLayout>
              <StatusRegion />
              <WorkingRegion />
              <MessageRegion />
              <SoftkeysGroup />
            </ScreenLayout>
            </>
          ) : (
            <>
            <ScreenLayout>
              <StatusRegion />
              <WorkingRegion />
              <MessageRegion />
              <SoftkeysGroup />
            </ScreenLayout>
            </>
          )}
        </div>
      </div>
    );
  }

  // Determinar variante según paso y pantalla
  const getStatusVariant = () => {
    if (step === 5) return 'infusing';
    if (step >= 3) return 'active';
    return 'setup';
  };

  const getWorkingVariant = () => {
    switch(state.currentScreen) {
      case 'therapy_selection': return 'therapy';
      case 'programming': return 'programming';
      case 'options_menu': return 'options';
      case 'confirmation': return 'confirmation';
      default: return step >= 3 ? 'infusing' : 'setup';
    }
  };

  return (
    <div className="h-70  bg-green-300">
      
      {/* REGIÓN SUPERIOR - Estado del sistema */}
      <div>
        <StatusRegion variant={getStatusVariant()} />
      </div>
      
      {/* REGIÓN PRINCIPAL - Trabajo/Programación */}
      <div>
        <WorkingRegion 
          variant={getWorkingVariant()}
          screen={state.currentScreen}
          selectedLine={state.screenData.selectedLine}
        />
      {/* REGIÓN INFERIOR */}
      <div> 
      {/* Indicador de batería */} {/* Mensajes del sistema */}
          <MessageRegion />
      </div>
        
        {/* SOFTKEYS */}
        <div>
          <SoftkeysGroup />
        </div>
      </div>
    </div>
  );
};

export default Lcd;