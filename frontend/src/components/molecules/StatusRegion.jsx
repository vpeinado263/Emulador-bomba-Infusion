import StatusLabel from "@/components/atoms/StatusRegion/StatusLabel";
import StatusRow from "@/components/atoms/StatusRegion/StatusRow";

const StatusRegion = ({ variant }) => {
  switch (variant) {
    case "emulador":
      return (
        <StatusRow>
          <StatusLabel />
        </StatusRow>
      );
    case "setup":
      return (
        <StatusRow>
          <StatusLabel />
        </StatusRow>
      );
    case "active":
      return <StatusRow />;
    case "infusing":
      return (
        <StatusRow />
      );
    case "ab":
      return (
        <StatusRow />
      );
    default:
      // Sin variant = línea simple
      return (
        <StatusRow>
          <StatusLabel />
        </StatusRow>
      );
  }
};

export default StatusRegion;
