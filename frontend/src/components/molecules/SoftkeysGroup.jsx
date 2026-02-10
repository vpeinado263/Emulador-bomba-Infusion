import { useSoftkeys } from "@/contexts/SoftkeysContext";
import SoftkeyButton from "@/components/atoms/Botones Individuales/SoftkeyButton";

const SoftkeysGroup = () => {
  const { state, actions } = useSoftkeys();
  const { activeSoftkeys, screenData } = state;

  const handleSoftkeyPress = (actionType) => {
    if (!actionType) return;

    // Mapear acciones según tu reducer
    const actionMap = {
      'SELECT_LINE_A': () => actions.selectLineA(),
      'SELECT_LINE_B': () => actions.selectLineB(),
      'CONFIRM_YES': () => actions.confirmYes(),
      'CONFIRM_NO': () => actions.confirmNo(),
      'NAVIGATE_BACK': () => actions.navigateBack(),
      'OPEN_THERAPY': () => actions.openTherapy(),
      'OPEN_OPTIONS': () => actions.openOptions(),
      'CLEAR_PROGRAM': () => actions.clearProgram(),
      'PAGE_UP': () => actions.pageUp(),
      'PAGE_DOWN': () => actions.pageDown(),
      'NAVIGATE_CHOOSE': () => console.log("Elegir"),
      'NAVIGATE_ENTER': () => console.log("Ingresar"),
      'OPEN_VOLUME_INF': () => console.log("Abrir Vol Inf")
    };

    const action = actionMap[actionType];
    if (action) {
      action();
    }
  };

  // Determinar si un softkey está activo
  const isSoftkeyActive = (softkey) => {
    if (softkey.action === 'SELECT_LINE_A' && screenData.selectedLine === 'A') {
      return true;
    }
    if (softkey.action === 'SELECT_LINE_B' && screenData.selectedLine === 'B') {
      return true;
    }
    return false;
  };

  return (
    <div className="flex justify-between space-x-1 px-2">
      {activeSoftkeys.map((softkey) => (
        <div key={softkey.id} className="flex-1 flex flex-col items-center">
          {softkey.visible ? (
            <>
              <SoftkeyButton
                label={softkey.label}
                onClick={() => handleSoftkeyPress(softkey.action)}
                disabled={!softkey.action}
                active={isSoftkeyActive(softkey)}
              />
              {/* Indicador de función activa
              {isSoftkeyActive(softkey) && (
                <div className="mt-1 w-2 h-2 bg-green-500 rounded-full"></div>
              )} */}
            </>
          ) : (
            <div className="h-16"></div> // Espacio para mantener alineación
          )}
        </div>
      ))}
    </div>
  );
};

export default SoftkeysGroup;