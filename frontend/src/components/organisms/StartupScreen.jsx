import { useDevice } from "@/contexts/DeviceContext";
import MessageRegion from "@/molecules/MessageRegion";
import StatusRegion from "@/molecules/StatusRegion";
import WorkingRegion from "@/molecules/WorkingRegion";
import SoftkeysSelector from "@/organisms/SoftkeysSelector";

const StartupScreen = () => {
  const {} = useDevice();

  return (
    <div className="h-70 bg-green-950 flex flex-col justify-between rounded-md">
      <div>
        <StatusRegion />
      </div>
      <WorkingRegion />
      <div>
        <MessageRegion />
      </div>
      <div>
        <SoftkeysSelector />
      </div>
    </div>
  );
};

export default StartupScreen;
