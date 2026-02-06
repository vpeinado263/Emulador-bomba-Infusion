import OnOff from "../atoms/Botones Individuales/OnOff";
import Start from "../atoms/Botones Individuales/Start";
import Stop from "../atoms/Botones Individuales/Stop";
import ChargeIndicator from "../atoms/Indicadores/ChargeIndicator";

const ActionButtonUno = () => {
  return (
    <div className="flex flex-col space-y-5">
      <Start />
      <Stop />
      <ChargeIndicator />
      <OnOff />
    </div>
  );
};

export default ActionButtonUno;
