import React from "react";

const operador = () => {
  return (
    <section className="text-center space-y-6">
      <h1 className="text-4xl font-bold text-gray-800">
        Teclas de Operación - Botón [ENCENDIDO/APAGADO]
      </h1>

      <p className="max-w-xl mx-auto text-gray-600">
        La tecla [ON/OFF] se utiliza para controlar la alimentación eléctrica
        del Plum A+. NOTA: Todas las infusiones deben estar detenidas para poder
        apagar el dispositivo. NOTA: Para confirmar el apagado correcto de la
        bomba, no desconecte el cable de alimentación hasta escuchar el "doble
        pitido" (aproximadamente 5 segundos). Si no se escucha el "doble
        pitido", la bomba se encenderá automáticamente al detectar que se perdió
        la alimentación AC y cambiará a modo de batería de respaldo.
      </p>
    </section>
  );
};

export default operador;
