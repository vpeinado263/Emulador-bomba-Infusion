import Select from "@/components/atoms/Botones Individuales/Select";
import Silence from "@/components/atoms/Botones Individuales/Silence";

const ActionButtonDos = () => {
  return (
    <div className="flex flex-col space-y-3">
      <Select />
      <Silence />
    </div>
  );
};

export default ActionButtonDos;
