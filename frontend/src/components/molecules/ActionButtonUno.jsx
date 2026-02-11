import OnOff from "@/components/atoms/Botones Individuales/OnOff";
import Start from "@/components/atoms/Botones Individuales/Start";
import Stop from "@/components/atoms/Botones Individuales/Stop";
import ChargeIndicator from "@/components/atoms/Indicadores/ChargeIndicator";

const ActionButtonUno = () => {
  return (
    <div className="flex flex-col space-y-6">
      <Start />
      <Stop />
      <ChargeIndicator />
      <OnOff />
    </div>
  );
};

export default ActionButtonUno;
