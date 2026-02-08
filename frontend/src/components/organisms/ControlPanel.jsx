import ActionButtonDos from "@/components/molecules/ActionButtonDos";
import ActionButtonUno from "@/components/molecules/ActionButtonUno";
import NumericKeys from "@/components/molecules/NumericKeys";

const ControlPanel = () => {
  return (
    <>
      <div className="flex justify-between gap-5">
        <div>
          <ActionButtonUno />
        </div>
        <div>
          <NumericKeys />
        </div>
        <div>
          <ActionButtonDos />
        </div>
      </div>
    </>
  );
};

export default ControlPanel;
