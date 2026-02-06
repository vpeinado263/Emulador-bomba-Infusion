import React from "react";
import DeviceLayout from "@layouts/DeviceLayout";

const simulacion = () => {
  return (
    <DeviceLayout>
      {/* Contenido de la simulación */}
      <div className="p-8">
        <h1 className="text-2xl font-bold text-center mb-6">
          Simulador de Bomba de Infusión
        </h1>
        <p className="text-center text-gray-600">
          Modo educativo - Departamento de Lavalle, Mendoza
        </p>
      </div>
    </DeviceLayout>
  );
};

export default simulacion;
