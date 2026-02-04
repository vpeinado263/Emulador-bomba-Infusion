import { useDevice } from "@/contexts/DeviceContext";
import ScreenLayout from "@Layouts/ScreenLayout";
import MessageRegion from "@molecules/MessageRegion";
import SoftkeyLabel from "@molecules/SoftkeyLabel";
import StatusRegion from "@molecules/StatusRegion";
import WorkingRegion from "@molecules/WorkingRegion";
import StartupScreen from "@organisms/StartupScreen";

const Lcd = () => {
  const { step, isOn, loading } = useDevice();

  switch (step) {
    case 0:
  return !isOn && !loading ? (
    <div className="relative w-64 h-70 rounded-md">
      <div className="absolute inset-0 bg-linear-to-br from-gray-900 to-black rounded-md 
                      border-2 border-gray-800 shadow-inner" />
      <div className="absolute top-0 left-0 right-0 h-1/3 
                      bg-linear-to-b from-gray-800/30 to-transparent rounded-t-md" />
      
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-gray-800 text-sm font-mono tracking-widest">
        </div>
      </div>
    </div>
  ) : (
    <StartupScreen />
  );

    case 1:
    case 2:
      return (
        <ScreenLayout>
          <StatusRegion variant="setup" />
          <WorkingRegion />
          <MessageRegion />
          <SoftkeyLabel />
        </ScreenLayout>
      );
    case 5:
      return (
        <ScreenLayout>
          <StatusRegion variant="ab" />
          <WorkingRegion variant="infusing" />
          <MessageRegion />
          <SoftkeyLabel />
        </ScreenLayout>
      );

    default:
      return null;
  }
};

export default Lcd;
