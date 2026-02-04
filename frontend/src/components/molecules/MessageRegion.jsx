import BatteryCapacitySymbol from "@atoms/Indicadores/BatteryCapacitySymbol";

const MessageRegion = ({ showBattery = true }) => {
  return (
    <div>
      <h1>mensaje </h1>
      <div className="h-7 bg-black">
        {showBattery && <BatteryCapacitySymbol />}
        </div>
    </div>
  );
};

export default MessageRegion;
