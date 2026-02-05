import { useDevice } from "@/contexts/DeviceContext";
import ScreenLayout from "@layouts/ScreenLayout";
import MessageRegion from "@molecules/MessageRegion";
import StatusRegion from "@molecules/StatusRegion";
import WorkingRegion from "@molecules/WorkingRegion";
import StartupScreen from "@organisms/StartupScreen";
import SoftkeysSelector from "./SoftkeysSelector";

const Lcd = () => {
  const { step, isOn, loading } = useDevice();

  if (loading || step === 0) {
    return <StartupScreen />;
  }

  switch (step) {
    case 1: // SETUP sin insertar
    case 2: // SETUP insertado
      return (
        <ScreenLayout>
          <StatusRegion variant="setup" />
          <WorkingRegion variant="setup" />
          <MessageRegion />
          <SoftkeysSelector />
        </ScreenLayout>
      );
    case 3: // Infusión activa
      return (
        <ScreenLayout>
          <StatusRegion variant="infusing" />
          <WorkingRegion variant="infusing" />
          <MessageRegion showBattery={true} />
          <SoftkeysSelector />
        </ScreenLayout>
      );
    case 4: // Pausado
      return (
        <ScreenLayout>
          <StatusRegion variant="paused" />
          <WorkingRegion variant="paused" />
          <MessageRegion />
          <SoftkeysSelector />
        </ScreenLayout>
      );
    case 5: // Alarma/Stop
      return (
        <ScreenLayout>
          <StatusRegion variant="ab" />
          <WorkingRegion variant="stopped" />
          <MessageRegion showAlert={true} />
          <SoftkeysSelector />
        </ScreenLayout>
      );
    default:
      return <StartupScreen />;
  }
};

export default Lcd;
