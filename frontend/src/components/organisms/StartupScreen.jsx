import MessageRegion from "@/components/molecules/MessageRegion";
import StatusRegion from "@/components/molecules/StatusRegion";
import WorkingRegion from "@/components/molecules/WorkingRegion";
import SoftkeysSelector from "@/components/organisms/SoftkeysSelector";

const StartupScreen = () => {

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
