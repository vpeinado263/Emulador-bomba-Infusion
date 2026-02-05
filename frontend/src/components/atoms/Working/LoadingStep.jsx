import React from "react";
import { useDevice } from "@/contexts/DeviceContext";

const LoadingStep = () => {
  const { loading } = useDevice(); // Añade esto para saber si está cargando

  return (
    <div className="flex-1 flex flex-col justify-center items-center text-sm">
      <div className="flex flex-col items-center mb-2">
        <span>Ver: 95.27.10.001 21/08/2025</span>
        <span>© Emulador Inc.</span>
      </div>
      <div className="flex flex-col items-center font-bold">
        <span>System Self check</span>
        <span className={loading ? "animate-pulse" : ""}>
          {loading ? "Running..." : "Completed ✓"}
        </span>
      </div>
    </div>
  );
};

export default LoadingStep;
