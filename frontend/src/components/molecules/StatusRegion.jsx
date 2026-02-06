import StatusLabel from "@/components/atoms/StatusRegion/StatusLabel";
import StatusRow from "@/components/atoms/StatusRegion/StatusRow";

const StatusRegion = ({ variant }) => {
  switch (variant) {
    case "emulador":
      return (
        <StatusRow>
          <StatusLabel>Emulator Plum Z+</StatusLabel>
        </StatusRow>
      );
    case "setup":
      return (
        <StatusRow>
          <StatusLabel>SETUP</StatusLabel>
        </StatusRow>
      );
    case "ab":
      return (
        <StatusRow>
          <StatusLabel flex={1}>A</StatusLabel>
          <StatusLabel flex={3}>STOPPED</StatusLabel>
          <StatusLabel flex={3}>STOPPED</StatusLabel>
          <StatusLabel flex={1}>B</StatusLabel>
        </StatusRow>
      );
    default:
      // Sin variant = pantalla apagada (vacia)
      return (
        <StatusRow>
          <StatusLabel className="bg-green-800 border-green-900"></StatusLabel>
        </StatusRow>
      );
  }
};

export default StatusRegion;
