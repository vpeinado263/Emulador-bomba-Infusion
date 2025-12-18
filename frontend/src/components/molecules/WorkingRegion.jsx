import { useDevice } from "@/contexts/DeviceContext";
import CloseStep from "../atoms/Working/CloseStep";
import InfusingStep from "../atoms/Working/InfusingStep";
import InsertStep from "../atoms/Working/InsertStep";
import LoadingStep from "../atoms/Working/LoadingStep";

const WorkingRegion = ({ variant }) => {
  const { step, inserted, closed, loading } = useDevice();
  const variants = {
    loading: <LoadingStep />,
    insert: <InsertStep />,
    close: <CloseStep />,
    infusing: <InfusingStep />,
  };

  if (variant) return variants[variant] || null;

  let defaultVariant;
  if (loading) defaultVariant = "loading";
  else if ((step === 1 || step === 2) && !inserted) defaultVariant = "insert";
  else if ((step === 1 || step === 2) && inserted && !closed)
    defaultVariant = "close";
  else if ((step === 1 || step === 2) && inserted && closed)
    defaultVariant = "infusing";

  return defaultVariant ? variants[defaultVariant] : null;
};

export default WorkingRegion;
