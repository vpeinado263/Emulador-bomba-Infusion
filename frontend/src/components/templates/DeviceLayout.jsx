import ControlSet from "../molecules/ControlSet";
import ControlPanel from "../organisms/ControlPanel";
import FluidIndicators from "../organisms/FluidIndicators";
import Lcd from "../organisms/Lcd";
import SoftkeysSelector from "../organisms/SoftkeysSelector";

const DeviceLayout = () => {
  return (
    <div className="flex space-x-6 items-start">
      <div className="flex flex-col justify-start">
        <ControlSet />
      </div>
      <div className="w-[370px] h-[600px] bg-gradient-to-b from-[#033c72] to-white rounded-2xl flex flex-col justify-between items-center p-4 shadow-lg">
        <FluidIndicators />
        <div className="flex flex-col items-center gap-4">
          <Lcd className="bg-white border-2 border-[#74ACDF] rounded-lg p-2 shadow-inner" />
          <SoftkeysSelector className="flex gap-2" />
        </div>
        <ControlPanel className="bg-[#74ACDF] p-2 rounded-lg w-full flex justify-around items-center shadow-md" />
      </div>
    </div>
  );
};

export default DeviceLayout;
