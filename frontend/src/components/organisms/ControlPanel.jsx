import ActionButtonDos from "@/components/molecules/ActionButtonDos";
import ActionButtonUno from "@/components/molecules/ActionButtonUno";
import NumericKeys from "@/components/molecules/NumericKeys";

const ControlPanel = () => {
  const handleKeyPress = (key) => {
    console.log("Tecla:", key);
  };

  return (
    <>
      <div className="flex justify-between gap-5">
        <div>
          <ActionButtonUno />
        </div>
        <div>
          <NumericKeys onKeyPress={handleKeyPress} />
        </div>
        <div>
          <ActionButtonDos />
        </div>
      </div>
    </>
  );
};

export default ControlPanel;
