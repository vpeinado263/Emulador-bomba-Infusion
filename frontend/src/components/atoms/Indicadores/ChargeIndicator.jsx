const ChargeIndicator = () => {
  return (
    <div className="relative w-17.5 h-7.5 flex items-center justify-center space-x-2">
      {" "}
      {/* w-17.5 = 17.5 * 4 = 70px (Tailwind usa escala de 1 = 0.25rem = 4px)*/}
      <img
        src="/icons//enchufe.svg"
        alt="Charge Indicator"
        width={60}
        height={60}
      />
      <div className="absolute w-3 h-3 rounded-full bg-yellow-600" />
    </div>
  );
};

export default ChargeIndicator;
