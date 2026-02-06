import { useDevice } from "@/contexts/DeviceContext";
import ScreenLayout from "@/components/layouts/ScreenLayout";
import ScreenLayoutOff from "@/components/layouts/ScreenLayoutOff";
import MessageRegion from "@/components/molecules/MessageRegion";
import StatusRegion from "@/components/molecules/StatusRegion";
import WorkingRegion from "@/components/molecules/WorkingRegion";
import SoftkeysSelector from "@/components/organisms/SoftkeysSelector";


const Lcd = () => {
  const { step, isOn, loading } = useDevice();

  switch (step) {
    case 0:
      <ScreenLayoutOff>
        <StatusRegion />
        <WorkingRegion /> 
        <MessageRegion />
        <SoftkeysSelector />
      </ScreenLayoutOff>;
    case 1:
    case 2:
      return (
        <ScreenLayout>
          <StatusRegion variant="setup" />
          <WorkingRegion />
          <MessageRegion />
          <SoftkeysSelector />
        </ScreenLayout>
      );
    case 5:
      return (
        <ScreenLayout>
          <StatusRegion variant="ab" />
          <WorkingRegion variant="infusing" />
          <MessageRegion />
        </ScreenLayout>
      );

    default:
      return null;
  }
};

export default Lcd;
