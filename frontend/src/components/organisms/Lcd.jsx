import { useDevice } from "@/contexts/DeviceContext";
import ScreenLayout from "@/layouts/ScreenLayout";
import MessageRegion from "@/molecules/MessageRegion";
import StatusRegion from "@/molecules/StatusRegion";
import WorkingRegion from "@/molecules/WorkingRegion";
import ScreenLayoutOff from "@/layouts/ScreenLayoutOff";
import SoftkeysSelector from "@/organisms/SoftkeysSelector";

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
