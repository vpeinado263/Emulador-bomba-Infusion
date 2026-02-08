import { useDevice } from "@/contexts/DeviceContext";

const BatteryWarning = () => {
  const {
    showBatteryWarning,
    setShowBatteryWarning,
    setIsCharging,
    setBatteryLevel,
  } = useDevice();

  if (!showBatteryWarning) return null;

  const handleContinue = () => {
    // Simula que está conectado a AC
    setIsCharging(true);
    setBatteryLevel(100); // Cargar al 100%
    setShowBatteryWarning(false);
  };

  const handleCancel = () => {
    setShowBatteryWarning(false);
    // Podrías querer apagar el dispositivo aquí
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-gray-800 border-2 border-yellow-500 p-6 rounded-lg shadow-2xl max-w-md w-full mx-4">
        {/* Icono de advertencia */}
        <div className="flex justify-center mb-4">
          <div className="bg-yellow-500 rounded-full p-3">
            <svg
              className="w-12 h-12 text-gray-800"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>

        {/* Título */}
        <h2 className="text-yellow-300 text-2xl font-bold text-center mb-2">
          ⚠️ Batería no instalada
        </h2>

        {/* Mensaje */}
        <p className="text-gray-200 text-center mb-6">
          Continuar sin batería? (solo con energía AC)
        </p>

        {/* PRECAUCIÓN del manual - Estilo similar al dispositivo médico */}
        <div className="bg-yellow-900 border-l-4 border-yellow-400 p-4 mb-6">
          <div className="flex items-start">
            <div className="shrink-0">
              <span className="text-yellow-300 font-bold">!</span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-bold text-yellow-200 uppercase">
                PRECAUCIÓN:
              </p>
              <p className="text-sm text-yellow-100 mt-1">
                NO OPERAR EL PLUM A+ EN PACIENTES CON LA BATERÍA REMOVIDA. EL
                USO DE UNA BATERÍA ADECUADAMENTE MANTENIDA Y CARGADA AYUDA A
                CONFIRMAR EL FUNCIONAMIENTO ADECUADO.
              </p>
            </div>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex space-x-4">
          <button
            onClick={handleContinue}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200 text-lg"
          >
            CONTINUAR
          </button>
          <button
            onClick={handleCancel}
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-gray-200 font-bold py-3 px-4 rounded-lg transition-colors duration-200 text-lg"
          >
            CANCELAR
          </button>
        </div>

        {/* Nota adicional */}
        <div className="mt-4 text-center">
          <p className="text-gray-400 text-sm">
            Nota: Operar solo con alimentación AC conectada
          </p>
        </div>
      </div>
    </div>
  );
};

export default BatteryWarning;
