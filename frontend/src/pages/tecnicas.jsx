import { useState, useEffect } from "react";
import { useDevice } from "@/contexts/DeviceContext";
import FluidDrop from "@/components/molecules/FluidDrop";
import MessageRegion from "@/components/molecules/MessageRegion";

const tecnicas = () => {
  const {
    isOn,
    inserted,
    setInserted,
    closed,
    setClosed,
    doorOpen,
    setDoorOpen,
    lineA,
    setLineA,
    lineB,
    setLineB,
    airInLine,
    setAirInLine,
    setAlarms,
  } = useDevice();

  const [step, setStep] = useState(1);
  const [flowRegulator, setFlowRegulator] = useState("closed"); // closed, drop, open
  const [dripChamber, setDripChamber] = useState(30); // %
  const [cassettePosition, setCassettePosition] = useState("upright"); // inverted, upright
  const [secondaryAttached, setSecondaryAttached] = useState(false);
  const [showTooltip, setShowTooltip] = useState(null);
  const [completedSteps, setCompletedSteps] = useState([]);

  const totalSteps = 12;

  // ========== VERIFICACIÓN DE PASOS COMPLETADOS ==========
  useEffect(() => {
    const completed = [];

    if (dripChamber >= 40 && dripChamber <= 60) completed.push(3);
    if (flowRegulator === "drop") completed.push(4);
    if (cassettePosition === "upright" && flowRegulator === "open")
      completed.push(5);
    if (flowRegulator === "closed") completed.push(6);
    if (inserted && doorOpen) completed.push(7);
    if (inserted && closed) completed.push(8);
    if (secondaryAttached) completed.push(9);
    if (lineB.status === "primed") completed.push(10);

    setCompletedSteps(completed);
  }, [
    dripChamber,
    flowRegulator,
    cassettePosition,
    inserted,
    doorOpen,
    closed,
    secondaryAttached,
    lineB.status,
  ]);

  // ========== SIMULACIÓN DE ALARMAS ==========
  const checkAirAlarm = () => {
    // Simular alarma si la bolsa está muy baja
    if (dripChamber < 20) {
      setAirInLine(true);
      setAlarms((prev) => [
        ...prev,
        {
          id: "DISTAL_AIR",
          message: "ALARMA: Aire distal detectado - Posicione bolsa más alta",
          priority: "CRITICAL",
          timestamp: new Date(),
        },
      ]);
    } else {
      setAirInLine(false);
    }
  };

  // ========== RESET DEL EJERCICIO ==========
  const resetExercise = () => {
    setStep(1);
    setFlowRegulator("closed");
    setDripChamber(30);
    setCassettePosition("upright");
    setInserted(false);
    setClosed(false);
    setDoorOpen(false);
    setSecondaryAttached(false);
    setLineA((prev) => ({ ...prev, status: "idle", rate: 0, vtbi: 100 }));
    setLineB((prev) => ({ ...prev, status: "idle", rate: 0, vtbi: 0 }));
    setAirInLine(false);
    setCompletedSteps([]);
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-900 to-gray-900 text-white">
      {/* ========== HEADER ========== */}
      <div className="bg-gray-800 border-b border-blue-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-3xl">💉</span>
              <h1 className="text-2xl font-bold text-blue-300">
                Aprende a Colocar el Set - Plum A+
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={resetExercise}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-bold transition-all"
              >
                ↺ Reiniciar Ejercicio
              </button>
              <div className="px-3 py-1 bg-blue-900 rounded-full text-sm">
                Paso {step} de {totalSteps}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========== BARRA DE PROGRESO ========== */}
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">
            Progreso del aprendizaje
          </span>
          <span className="text-sm font-bold text-green-400">
            {completedSteps.length}/{totalSteps} pasos completados
          </span>
        </div>
        <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-linear-to-r from-green-500 to-blue-500 transition-all duration-500"
            style={{ width: `${(completedSteps.length / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* ========== CONTENIDO PRINCIPAL ========== */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ===== COLUMNA IZQUIERDA - INSTRUCCIONES ===== */}
          <div className="lg:col-span-2 space-y-6">
            {/* PASO 1: ADVERTENCIA INICIAL */}
            <div
              className={`p-6 rounded-xl border-2 transition-all ${
                completedSteps.includes(1)
                  ? "bg-green-900/30 border-green-500"
                  : "bg-gray-800 border-gray-700"
              }`}
            >
              <div className="flex items-start">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 ${
                    completedSteps.includes(1)
                      ? "bg-green-500 text-white"
                      : "bg-gray-700 text-gray-300"
                  }`}
                >
                  1
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-yellow-400">
                      ⚠️ ADVERTENCIA
                    </h3>
                    {completedSteps.includes(1) && (
                      <span className="text-green-400 text-sm">
                        ✓ Completado
                      </span>
                    )}
                  </div>
                  <p className="text-gray-300">
                    Organice el tubing, cables y cordones para minimizar el
                    riesgo de estrangulamiento o enredo del paciente.
                  </p>
                  <div className="mt-4 p-4 bg-gray-900 rounded-lg">
                    <label className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={completedSteps.includes(1)}
                        onChange={(e) => {
                          if (e.target.checked)
                            setCompletedSteps([...completedSteps, 1]);
                          else
                            setCompletedSteps(
                              completedSteps.filter((s) => s !== 1),
                            );
                        }}
                        className="w-5 h-5 rounded border-gray-600 text-green-500"
                      />
                      <span className="text-sm text-gray-400">
                        Confirmo que he leído y entendido la advertencia
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* PASO 2: PREPARACIÓN DEL SET */}
            <div
              className={`p-6 rounded-xl border-2 transition-all ${
                completedSteps.includes(2)
                  ? "bg-green-900/30 border-green-500"
                  : "bg-gray-800 border-gray-700"
              }`}
            >
              <div className="flex items-start">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 ${
                    completedSteps.includes(2)
                      ? "bg-green-500 text-white"
                      : "bg-gray-700 text-gray-300"
                  }`}
                >
                  2
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">
                    Preparación del Set
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Regulador de flujo:</span>
                      <button
                        onClick={() => setFlowRegulator("closed")}
                        className={`px-4 py-2 rounded-lg font-bold transition-all ${
                          flowRegulator === "closed"
                            ? "bg-red-600 text-white ring-2 ring-red-400"
                            : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                        }`}
                      >
                        CERRADO
                      </button>
                    </div>
                    <div className="p-4 bg-gray-900 rounded-lg">
                      <span className="text-sm text-gray-400 block mb-2">
                        ✔ Asegúrese de que el regulador de flujo esté cerrado
                      </span>
                      {flowRegulator === "closed" && (
                        <span className="text-green-400 text-sm flex items-center">
                          ✓ Correcto - Regulador cerrado
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* PASO 3: CÁMARA DE GOTEO */}
            <div
              className={`p-6 rounded-xl border-2 transition-all ${
                completedSteps.includes(3)
                  ? "bg-green-900/30 border-green-500"
                  : "bg-gray-800 border-gray-700"
              }`}
            >
              <div className="flex items-start">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 ${
                    completedSteps.includes(3)
                      ? "bg-green-500 text-white"
                      : "bg-gray-700 text-gray-300"
                  }`}
                >
                  3
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">
                    Cámara de Goteo
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">
                    Llene la cámara de goteo hasta aproximadamente la mitad o
                    hasta la marca de nivel.
                    <span className="text-yellow-400 block mt-1">
                      No la llene completamente.
                    </span>
                  </p>

                  <div className="relative h-32 bg-gray-900 rounded-lg overflow-hidden mb-4">
                    {/* Representación visual de la cámara de goteo */}
                    <div
                      className="absolute bottom-0 left-0 right-0 bg-blue-500/50 transition-all duration-500"
                      style={{ height: `${dripChamber}%` }}
                    />
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-2xl">
                      💧
                    </div>
                    <div className="absolute top-0 left-0 right-0 text-center text-xs text-gray-400 p-2">
                      {dripChamber < 40
                        ? "⬆️ Subir nivel"
                        : dripChamber > 60
                          ? "⬇️ Bajar nivel"
                          : "✅ Nivel correcto"}
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() =>
                        setDripChamber((prev) => Math.max(0, prev - 10))
                      }
                      className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg"
                    >
                      -10%
                    </button>
                    <span className="flex-1 text-center font-bold">
                      {dripChamber}%
                    </span>
                    <button
                      onClick={() =>
                        setDripChamber((prev) => Math.min(100, prev + 10))
                      }
                      className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg"
                    >
                      +10%
                    </button>
                  </div>

                  <div className="mt-4 p-3 bg-blue-900/50 rounded-lg border-l-4 border-blue-500">
                    <span className="text-sm text-blue-300">
                      📌 NOTA: Para evitar alarmas de aire distal, confirme que
                      la bolsa de fluido esté posicionada más alta que la bomba.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* PASO 4-6: CEBADO DEL CASSETTE */}
            <div
              className={`p-6 rounded-xl border-2 transition-all ${
                completedSteps.includes(4) &&
                completedSteps.includes(5) &&
                completedSteps.includes(6)
                  ? "bg-green-900/30 border-green-500"
                  : "bg-gray-800 border-gray-700"
              }`}
            >
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center font-bold mr-4">
                  4-6
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-4">
                    Cebado del Set
                  </h3>

                  {/* Sub-paso 4: Invertir cassette */}
                  <div className="mb-6 p-4 bg-gray-900 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <span className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-xs mr-3">
                          4
                        </span>
                        <span className="text-gray-300">
                          Invierta el cassette
                        </span>
                      </div>
                      <button
                        onClick={() =>
                          setCassettePosition(
                            cassettePosition === "upright"
                              ? "inverted"
                              : "upright",
                          )
                        }
                        className={`px-4 py-2 rounded-lg transition-all ${
                          cassettePosition === "inverted"
                            ? "bg-green-600 text-white"
                            : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                        }`}
                      >
                        {cassettePosition === "inverted"
                          ? "✓ Invertido"
                          : "Invertir"}
                      </button>
                    </div>
                  </div>

                  {/* Sub-paso 5: Gota en cámara */}
                  <div className="mb-6 p-4 bg-gray-900 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <span className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-xs mr-3">
                          5
                        </span>
                        <span className="text-gray-300">
                          Gire regulador antihorario hasta ver gota
                        </span>
                      </div>
                      <button
                        onClick={() =>
                          setFlowRegulator(
                            flowRegulator === "drop" ? "open" : "drop",
                          )
                        }
                        className={`px-4 py-2 rounded-lg transition-all ${
                          flowRegulator === "drop"
                            ? "bg-green-600 text-white"
                            : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                        }`}
                      >
                        {flowRegulator === "drop"
                          ? "✓ Gota visible"
                          : "Simular gota"}
                      </button>
                    </div>
                    {flowRegulator === "drop" && (
                      <div className="mt-3 text-center">
                        <span className="text-3xl animate-bounce inline-block">
                          💧
                        </span>
                        <span className="text-sm text-green-400 block mt-1">
                          Gota detectada en cámara de bombeo
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Sub-paso 6: Posición vertical */}
                  <div className="mb-4 p-4 bg-gray-900 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <span className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-xs mr-3">
                          6
                        </span>
                        <span className="text-gray-300">
                          Cassette vertical + abrir regulador
                        </span>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setCassettePosition("upright")}
                          className={`px-3 py-2 rounded-lg text-sm ${
                            cassettePosition === "upright"
                              ? "bg-blue-600 text-white"
                              : "bg-gray-700 text-gray-300"
                          }`}
                        >
                          Vertical
                        </button>
                        <button
                          onClick={() => setFlowRegulator("open")}
                          className={`px-3 py-2 rounded-lg text-sm ${
                            flowRegulator === "open"
                              ? "bg-blue-600 text-white"
                              : "bg-gray-700 text-gray-300"
                          }`}
                        >
                          Abrir
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Sub-paso 7: Cerrar regulador */}
                  <div className="p-4 bg-gray-900 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <span className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-xs mr-3">
                          7
                        </span>
                        <span className="text-gray-300">
                          Cierre regulador - Confirme no flujo
                        </span>
                      </div>
                      <button
                        onClick={() => setFlowRegulator("closed")}
                        className={`px-4 py-2 rounded-lg ${
                          flowRegulator === "closed"
                            ? "bg-green-600 text-white"
                            : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                        }`}
                      >
                        Cerrar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* PASO 7-8: CARGA DEL CASSETTE */}
            <div
              className={`p-6 rounded-xl border-2 transition-all ${
                completedSteps.includes(7) && completedSteps.includes(8)
                  ? "bg-green-900/30 border-green-500"
                  : "bg-gray-800 border-gray-700"
              }`}
            >
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center font-bold mr-4">
                  7-8
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-4">
                    Carga del Cassette
                  </h3>

                  <div className="space-y-4">
                    {/* Abrir puerta */}
                    <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                      <div className="flex items-center">
                        <span className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-xs mr-3">
                          7
                        </span>
                        <span>Abrir puerta del cassette</span>
                      </div>
                      <button
                        onClick={() => setDoorOpen(true)}
                        className={`px-4 py-2 rounded-lg ${
                          doorOpen
                            ? "bg-green-600 text-white"
                            : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                        }`}
                        disabled={doorOpen}
                      >
                        {doorOpen ? "✓ Puerta abierta" : "Abrir puerta"}
                      </button>
                    </div>

                    {/* Insertar cassette */}
                    <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                      <div className="flex items-center">
                        <span className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-xs mr-3">
                          8
                        </span>
                        <span>Insertar cassette en guías</span>
                      </div>
                      <button
                        onClick={() => setInserted(true)}
                        className={`px-4 py-2 rounded-lg ${
                          inserted
                            ? "bg-green-600 text-white"
                            : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                        }`}
                        disabled={!doorOpen || inserted}
                      >
                        {inserted ? "✓ Cassette insertado" : "Insertar"}
                      </button>
                    </div>

                    {/* Cerrar puerta */}
                    <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                      <div className="flex items-center">
                        <span className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-xs mr-3">
                          9
                        </span>
                        <span>Cerrar puerta del cassette</span>
                      </div>
                      <button
                        onClick={() => {
                          setClosed(true);
                          setDoorOpen(false);
                        }}
                        className={`px-4 py-2 rounded-lg ${
                          closed
                            ? "bg-green-600 text-white"
                            : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                        }`}
                        disabled={!inserted || closed}
                      >
                        {closed ? "✓ Puerta cerrada" : "Cerrar puerta"}
                      </button>
                    </div>

                    {closed && (
                      <div className="mt-4 p-4 bg-green-900/50 rounded-lg border-l-4 border-green-500">
                        <span className="text-green-400 font-bold">
                          ✅ Cassette cargado correctamente
                        </span>
                        <p className="text-sm text-green-300 mt-1">
                          Confirme que no haya flujo y no aparezcan dobleces en
                          el tubing.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* PASO 9-10: LÍNEA SECUNDARIA */}
            <div
              className={`p-6 rounded-xl border-2 transition-all ${
                completedSteps.includes(9) && completedSteps.includes(10)
                  ? "bg-green-900/30 border-green-500"
                  : "bg-gray-800 border-gray-700"
              }`}
            >
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center font-bold mr-4">
                  9-10
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-purple-400 mb-4">
                    Línea Secundaria
                  </h3>

                  <div className="bg-yellow-900/50 border-l-4 border-yellow-500 p-4 mb-4">
                    <span className="font-bold text-yellow-300">
                      PRECAUCIÓN:
                    </span>
                    <p className="text-sm text-yellow-200 mt-1">
                      Consulte el etiquetado del fármaco para confirmar
                      compatibilidad, concentración, tasas de entrega y
                      volúmenes adecuados para modo Concurrente o Piggyback.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                      <div className="flex items-center">
                        <span className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-xs mr-3">
                          9
                        </span>
                        <span>Conectar contenedor secundario</span>
                      </div>
                      <button
                        onClick={() => setSecondaryAttached(!secondaryAttached)}
                        className={`px-4 py-2 rounded-lg ${
                          secondaryAttached
                            ? "bg-green-600 text-white"
                            : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                        }`}
                      >
                        {secondaryAttached ? "✓ Conectado" : "Conectar"}
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                      <div className="flex items-center">
                        <span className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-xs mr-3">
                          10
                        </span>
                        <span>Cebar línea secundaria</span>
                      </div>
                      <button
                        onClick={() =>
                          setLineB((prev) => ({
                            ...prev,
                            status: "primed",
                            vtbi: 50,
                            rate: 25,
                          }))
                        }
                        className={`px-4 py-2 rounded-lg ${
                          lineB.status === "primed"
                            ? "bg-green-600 text-white"
                            : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                        }`}
                        disabled={!secondaryAttached}
                      >
                        {lineB.status === "primed" ? "✓ Cebada" : "Cebar"}
                      </button>
                    </div>

                    {lineB.status === "primed" && (
                      <div className="p-4 bg-blue-900/50 rounded-lg">
                        <span className="text-blue-300 font-bold">
                          ℹ️ Línea secundaria lista
                        </span>
                        <p className="text-sm text-blue-200 mt-1">
                          Abra todas las pinzas proximales antes de presionar
                          [START]
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== COLUMNA DERECHA - SIMULADOR VISUAL ===== */}
          <div className="space-y-6">
            {/* Estado actual del set */}
            <div className="bg-gray-800 p-6 rounded-xl border-2 border-blue-500 sticky top-24">
              <h3 className="text-xl font-bold text-blue-400 mb-6 flex items-center">
                <span className="mr-2">📊</span>
                Estado del Set
              </h3>

              <div className="space-y-4">
                {/* Representación visual del cassette */}
                <div className="bg-gray-900 p-4 rounded-lg">
                  <div className="flex justify-center mb-4">
                    <FluidDrop line="A" />
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-gray-800 p-2 rounded">
                      <span className="text-gray-400">Cassette:</span>
                      <span
                        className={`ml-1 font-bold ${inserted ? "text-green-400" : "text-red-400"}`}
                      >
                        {inserted ? "Insertado" : "No insertado"}
                      </span>
                    </div>
                    <div className="bg-gray-800 p-2 rounded">
                      <span className="text-gray-400">Puerta:</span>
                      <span
                        className={`ml-1 font-bold ${closed ? "text-green-400" : "text-red-400"}`}
                      >
                        {closed ? "Cerrada" : "Abierta"}
                      </span>
                    </div>
                    <div className="bg-gray-800 p-2 rounded">
                      <span className="text-gray-400">Regulador:</span>
                      <span
                        className={`ml-1 font-bold ${
                          flowRegulator === "closed"
                            ? "text-gray-400"
                            : flowRegulator === "drop"
                              ? "text-yellow-400"
                              : "text-green-400"
                        }`}
                      >
                        {flowRegulator === "closed"
                          ? "Cerrado"
                          : flowRegulator === "drop"
                            ? "Goteando"
                            : "Abierto"}
                      </span>
                    </div>
                    <div className="bg-gray-800 p-2 rounded">
                      <span className="text-gray-400">Cámara:</span>
                      <span className="ml-1 font-bold text-blue-400">
                        {dripChamber}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Lista de verificación */}
                <div className="bg-gray-900 p-4 rounded-lg">
                  <h4 className="font-bold text-white mb-3">
                    ✅ Lista de verificación
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <span
                        className={`w-4 h-4 rounded-full mr-2 flex items-center justify-center text-xs ${
                          flowRegulator === "closed"
                            ? "bg-green-600"
                            : "bg-gray-600"
                        }`}
                      >
                        {flowRegulator === "closed" && "✓"}
                      </span>
                      Regulador cerrado
                    </li>
                    <li className="flex items-center">
                      <span
                        className={`w-4 h-4 rounded-full mr-2 flex items-center justify-center text-xs ${
                          dripChamber >= 40 && dripChamber <= 60
                            ? "bg-green-600"
                            : "bg-gray-600"
                        }`}
                      >
                        {dripChamber >= 40 && dripChamber <= 60 && "✓"}
                      </span>
                      Cámara de goteo al 50%
                    </li>
                    <li className="flex items-center">
                      <span
                        className={`w-4 h-4 rounded-full mr-2 flex items-center justify-center text-xs ${
                          flowRegulator === "drop"
                            ? "bg-green-600"
                            : "bg-gray-600"
                        }`}
                      >
                        {flowRegulator === "drop" && "✓"}
                      </span>
                      Gota visible en cámara
                    </li>
                    <li className="flex items-center">
                      <span
                        className={`w-4 h-4 rounded-full mr-2 flex items-center justify-center text-xs ${
                          inserted && closed ? "bg-green-600" : "bg-gray-600"
                        }`}
                      >
                        {inserted && closed && "✓"}
                      </span>
                      Cassette cargado correctamente
                    </li>
                    <li className="flex items-center">
                      <span
                        className={`w-4 h-4 rounded-full mr-2 flex items-center justify-center text-xs ${
                          !airInLine ? "bg-green-600" : "bg-red-600"
                        }`}
                      >
                        {!airInLine && "✓"}
                      </span>
                      Sin alarmas de aire
                    </li>
                  </ul>
                </div>

                {/* Mensaje del sistema */}
                <div className="bg-gray-900 p-4 rounded-lg">
                  <MessageRegion />
                </div>

                {/* Botón de ayuda */}
                <button
                  onClick={checkAirAlarm}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold transition-all"
                >
                  🔍 Verificar alarmas
                </button>

                {/* Indicador de éxito */}
                {completedSteps.length === totalSteps && (
                  <div className="mt-6 p-6 bg-green-900 border-2 border-green-500 rounded-lg text-center animate-pulse">
                    <span className="text-4xl block mb-3">🎉</span>
                    <h4 className="text-xl font-bold text-green-300 mb-2">
                      ¡Excelente trabajo!
                    </h4>
                    <p className="text-green-200 text-sm">
                      Has completado todos los pasos para colocar el set
                      correctamente.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ===== SECCIÓN DE FLUJO POR GRAVEDAD Y DESCARTA ===== */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Suspensión del control electrónico */}
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <h3 className="text-xl font-bold text-yellow-400 mb-4">
              ⚖️ Flujo por Gravedad
            </h3>
            <div className="space-y-3">
              <div className="flex items-center p-3 bg-gray-900 rounded-lg">
                <span className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                  1
                </span>
                <span>Presione [STOP]</span>
              </div>
              <div className="flex items-center p-3 bg-gray-900 rounded-lg">
                <span className="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                  2
                </span>
                <span>
                  Abra puerta, retire cassette (flujo se cierra automáticamente)
                </span>
              </div>
              <div className="flex items-center p-3 bg-gray-900 rounded-lg">
                <span className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                  3
                </span>
                <span>
                  Gire regulador antihorario para configurar tasa por gravedad
                </span>
              </div>
              <div className="mt-4 p-3 bg-gray-900 rounded-lg border-l-4 border-gray-600">
                <span className="text-sm text-gray-400">
                  ℹ️ El regulador se cierra automáticamente al abrir la puerta
                  para prevenir flujo libre accidental.
                </span>
              </div>
            </div>
          </div>

          {/* Descarte del set */}
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <h3 className="text-xl font-bold text-red-400 mb-4">
              🗑️ Descarte del Set
            </h3>
            <div className="space-y-3">
              <div className="flex items-center p-3 bg-gray-900 rounded-lg">
                <span className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                  1
                </span>
                <span>Presione [STOP]</span>
              </div>
              <div className="flex items-center p-3 bg-gray-900 rounded-lg">
                <span className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                  2
                </span>
                <span>Abra puerta, retire cassette</span>
              </div>
              <div className="flex items-center p-3 bg-gray-900 rounded-lg">
                <span className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                  3
                </span>
                <span>Cierre la puerta</span>
              </div>
              <div className="flex items-center p-3 bg-gray-900 rounded-lg">
                <span className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                  4
                </span>
                <span>
                  Descarte el set y contenedor según política hospitalaria
                </span>
              </div>
              <div className="mt-4 p-3 bg-gray-900 rounded-lg border-l-4 border-red-500">
                <span className="text-sm text-red-400 font-bold">
                  ⚠️ El set debe cambiarse según guías CDC o política
                  institucional.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* NOTA FINAL */}
        <div className="mt-8 p-6 bg-blue-900/50 rounded-xl border border-blue-500">
          <div className="flex items-start">
            <span className="text-blue-300 text-2xl mr-4">📘</span>
            <div>
              <h4 className="text-lg font-bold text-blue-300 mb-2">
                Referencia del Manual
              </h4>
              <p className="text-blue-200 text-sm">
                Sección 3.4 - Sets de Administración • Sección 3.5 - Flujo por
                Gravedad • Sección 3.6 - Descarte
              </p>
              <p className="text-blue-200 text-sm mt-2">
                El Plum A+ es compatible con una amplia gama de sets de
                administración de la serie LifeCare Plum.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default tecnicas;
