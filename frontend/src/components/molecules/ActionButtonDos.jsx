import Select from "@/components/atoms/Botones Individuales/Select";
import Silence from "@/components/atoms/Botones Individuales/Silence";

const ActionButtonDos = () => {
  return (
    <div className="flex flex-col gap-3 items-center">
      <Select />
      <Silence />
    </div>
  );
};

export default ActionButtonDos;
