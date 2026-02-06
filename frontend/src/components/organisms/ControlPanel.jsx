import ActionButtonsUno from "@/molecules/ActionButtonUno";
import ActionsButtonsDos from "@/molecules/ActionButtonDos";
import NumericKeys from "@/molecules/NumericKeys";

const ControlPanel = () => {
  const handleKeyPress = (key) => {
    console.log("Tecla:", key);
  };

  return (
    <>
      <div className="flex justify-between gap-5">
        <div>
          <ActionButtonsUno />
        </div>
        <div>
          <NumericKeys onKeyPress={handleKeyPress} />
        </div>
        <div>
          <ActionsButtonsDos />
        </div>
      </div>
    </>
  );
};

export default ControlPanel;
