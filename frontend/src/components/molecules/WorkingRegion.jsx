import { useDevice } from "@/contexts/DeviceContext";
import CloseStep from "@/components/atoms/Working/CloseStep";
import InfusingStep from "@/components/atoms/Working/InfusingStep";
import InsertStep from "@/components/atoms/Working/InsertStep";
import LoadingStep from "@/components/atoms/Working/LoadingStep";

const WorkingRegion = ({ variant }) => {
  const { step, inserted, closed, loading, isOn } = useDevice();

  const variants = {
    loading: <LoadingStep />,
    insert: <InsertStep />,
    close: <CloseStep />,
    infusing: <InfusingStep />,
    stopped: (
      <div className="flex-1 flex flex-col justify-center items-center text-sm">
        <div className="flex flex-col items-center mb-2">
          <span className="font-bold text-red-600">STOPPED</span>
          <span>Infusión detenida</span>
        </div>
      </div>
    ),
  };

  if (variant) return variants[variant] || <LoadingStep />;

  // Determinar variante por defecto
  if (loading) return variants.loading;

  if (step === 0) return variants.loading;

  if ((step === 1 || step === 2) && !inserted) return variants.insert;

  if ((step === 1 || step === 2) && inserted && !closed) return variants.close;

  if ((step === 1 || step === 2) && inserted && closed)
    return variants.infusing;

  if (step === 3) return variants.infusing;

  if (step === 4 || step === 5) return variants.stopped;

  return variants.loading;
};

export default WorkingRegion;
