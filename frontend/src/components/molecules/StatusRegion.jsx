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
          <StatusLabel></StatusLabel>
        </StatusRow>
      );
    case "active":
      return <StatusRow></StatusRow>;
    case "infusing":
      return (
        <StatusRow>
          <div className="flex-1 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
              <StatusLabel className="font-bold">INFUNDIENDO</StatusLabel>
            </div>
            <StatusLabel className="text-sm">PLUM A+</StatusLabel>
          </div>
        </StatusRow>
      );
    case "ab":
      return (
        <StatusRow>
          <div className="flex-1 flex justify-between items-center">
            <StatusLabel className="bg-red-700/30 text-red-800 px-2 py-1 rounded text-sm">
              A DETENIDA
            </StatusLabel>
            <StatusLabel className="text-sm">|</StatusLabel>
            <StatusLabel className="bg-red-700/30 text-red-800 px-2 py-1 rounded text-sm">
              B DETENIDA
            </StatusLabel>
          </div>
        </StatusRow>
      );
    default:
      // Sin variant = línea simple
      return (
        <StatusRow>
          <div className="flex-1 flex justify-between items-center">
            <StatusLabel className="text-sm">PLUM A+</StatusLabel>
            <StatusLabel className="text-sm">SISTEMA OPERATIVO</StatusLabel>
          </div>
        </StatusRow>
      );
  }
};

export default StatusRegion;
