import { useDevice } from "@/contexts/DeviceContext";
import MessageRegion from "../molecules/MessageRegion";
import StatusRegion from "../molecules/StatusRegion";
import WorkingRegion from "../molecules/WorkingRegion";
import SoftkeysSelector from "./SoftkeysSelector";

const StartupScreen = () => {
  const { step } = useDevice();

  return (
    <div className="w-64 h-60 bg-green-200 flex flex-col justify-between rounded-md">
      <div>
        <StatusRegion/>
      </div>
      <WorkingRegion/>
      <div>
        <MessageRegion/>
      </div>
      <div>
        <SoftkeysSelector />
      </div>
      
    </div>
  );
};

export default StartupScreen;
