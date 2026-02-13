import { useState } from "react";
import { useDevice } from "@/contexts/DeviceContext";
import OnOff from "@/components/atoms/Botones Individuales/OnOff";
import Start from "@/components/atoms/Botones Individuales/Start";
import Stop from "@/components/atoms/Botones Individuales/Stop";
import Silence from "@/components/atoms/Botones Individuales/Silence";
import Select from "@/components/atoms/Botones Individuales/Select";
import NumericKeys from "@/components/molecules/NumericKeys";
import SoftkeysGroup from "@/components/molecules/SoftkeysGroup";
import FluidIndicators from "@/components/organisms/FluidIndicators";
import ChargeIndicator from "@/components/atoms/Indicadores/ChargeIndicator";
import BatteryCapacitySymbol from "@/components/atoms/Indicadores/BatteryCapacitySymbol";

const operador = () => {
  const { isOn, batteryLevel, isCharging, lineA, lineB } = useDevice();
  const [activeSection, setActiveSection] = useState("onoff");
  const [audioLevel, setAudioLevel] = useState(70);
  const [keypadLocked, setKeypadLocked] = useState(false);
  const [wandActive, setWandActive] = useState(false);
  const [passwordBuffer, setPasswordBuffer] = useState("");

  // ========== CONFIGURACIÓN DE AUDIO ==========
  const handleAudioChange = (level) => {
    setAudioLevel(Math.min(100, Math.max(0, level)));
  };

  // ========== CONTRASEÑA DE BLOQUEO (.963) ==========
  const handlePasswordInput = (key) => {
    const newBuffer = passwordBuffer + key;
    setPasswordBuffer(newBuffer);

    if (newBuffer === ".963") {
      setKeypadLocked(!keypadLocked);
      setPasswordBuffer("");
    }

    setTimeout(() => setPasswordBuffer(""), 3000);
  };

  // ========== SECCIONES DEL MANUAL ==========
  const sections = [
    { id: "onoff", label: "ON/OFF", icon: "" },
    { id: "start", label: "START", icon: "" },
    { id: "stop", label: "STOP", icon: "" },
    { id: "silence", label: "SILENCE", icon: "" },
    { id: "select", label: "SELECT", icon: "" },
    { id: "numeric", label: "TECLADO", icon: "" },
    { id: "softkeys", label: "SOFTKEYS", icon: "" },
    { id: "indicators", label: "INDICADORES", icon: "" },
    { id: "rear", label: "PANEL TRASERO", icon: "" },
  ];

  return (
    <div>
      <div className="min-h-screen bg-linear-to-b from-slate-50 to-white">
        
        {/* ========== ENCABEZADO ========== */}
        <div className="bg-slate-800 text-white py-16 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-sm uppercase tracking-wider text-slate-300 border-b border-slate-600 pb-2 inline-block mb-6">
              Formación para el personal de salud
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Operadores de Bomba de Infusión
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Personal autorizado, responsabilidades y requisitos para la operación segura del equipo
            </p>
          </div>
        </div>

        {/* ========== CONTENIDO PRINCIPAL ========== */}
        <div className="max-w-5xl mx-auto px-6 py-16 space-y-16">
          
          {/* SECCIÓN 1: ¿QUIÉNES PUEDEN OPERAR EL EQUIPO? */}
          <section className="space-y-6">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-3xl font-bold text-slate-800">
                Personal autorizado
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
                <h3 className="text-xl font-bold text-slate-700 mb-4 flex items-center gap-2">
                  <span className="w-2 h-6 bg-green-500 rounded-full"></span>
                  Profesionales habilitados
                </h3>
                <ul className="space-y-4 text-slate-600">
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 text-xl">✓</span>
                    <div>
                      <span className="font-semibold text-slate-800">Enfermeros/as</span>
                      <p className="text-sm text-slate-500">Profesionales con título habilitante</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 text-xl">✓</span>
                    <div>
                      <span className="font-semibold text-slate-800">Médicos</span>
                      <p className="text-sm text-slate-500">En áreas de cuidados intensivos, emergencias y cirugía</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 text-xl">✓</span>
                    <div>
                      <span className="font-semibold text-slate-800">Técnicos en enfermería</span>
                      <p className="text-sm text-slate-500">Bajo supervisión directa del profesional a cargo</p>
                    </div>
                  </li>
                </ul>
              </div>
              
              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
                <h3 className="text-xl font-bold text-slate-700 mb-4 flex items-center gap-2">
                  <span className="w-2 h-6 bg-amber-500 rounded-full"></span>
                  Personal en formación
                </h3>
                <ul className="space-y-4 text-slate-600">
                  <li className="flex items-start gap-3">
                    <div>
                      <span className="font-semibold text-slate-800">Estudiantes avanzados</span>
                      <p className="text-sm text-slate-500">Solo bajo supervisión directa y en contextos de práctica supervisada</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div>
                      <span className="font-semibold text-slate-800">Residentes</span>
                      <p className="text-sm text-slate-500">Durante su rotación por servicios de alta complejidad</p>
                    </div>
                  </li>
                </ul>
                <div className="mt-6 p-4 bg-amber-50 rounded-xl border-l-4 border-amber-500">
                  <p className="text-sm text-amber-800">
                    <span className="font-bold">IMPORTANTE:</span> La formación práctica debe realizarse en entornos simulados o con supervisión directa antes de operar el equipo en pacientes reales.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECCIÓN 2: RESPONSABILIDADES DEL OPERADOR */}
          <section className="space-y-6">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-3xl font-bold text-slate-800">
                Responsabilidades del operador
              </h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-3">Verificación previa</h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start gap-2">• Inspeccionar el equipo antes de cada uso</li>
                  <li className="flex items-start gap-2">• Confirmar que no haya daños visibles</li>
                  <li className="flex items-start gap-2">• Verificar que las autopruebas se completen exitosamente</li>
                  <li className="flex items-start gap-2">• Revisar fecha de calibración y mantenimiento</li>
                </ul>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-3">Programación segura</h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start gap-2">• Verificar prescripción médica antes de programar</li>
                  <li className="flex items-start gap-2">• Confirmar fármaco, concentración y dosis</li>
                  <li className="flex items-start gap-2">• Doble verificación con otro profesional</li>
                  <li className="flex items-start gap-2">• Programar y confirmar parámetros antes de iniciar</li>
                </ul>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-3">Monitoreo y alarmas</h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start gap-2">• Responder a todas las alarmas de inmediato</li>
                  <li className="flex items-start gap-2">• Verificar la causa antes de silenciar</li>
                  <li className="flex items-start gap-2">• Monitorear periódicamente la infusión</li>
                  <li className="flex items-start gap-2">• Registrar eventos y complicaciones</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-8 bg-slate-800 text-white rounded-2xl p-8">
              <div className="flex items-start gap-4">
                <div>
                  <p className="text-lg font-medium text-slate-200 mb-2">
                    "El operador es responsable no solo de conocer el funcionamiento técnico del equipo, 
                    sino de garantizar que la terapia prescrita se administre de forma segura y efectiva."
                  </p>
                  <p className="text-sm text-slate-400">— Guía de buenas prácticas en infusión continua</p>
                </div>
              </div>
            </div>
          </section>

          {/* SECCIÓN 3: REQUISITOS DE FORMACIÓN */}
          <section className="space-y-6">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-3xl font-bold text-slate-800">
                Requisitos de formación
              </h2>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-bold text-slate-800 mb-4 text-lg">Conocimientos teóricos necesarios</h3>
                  <ul className="space-y-3 text-slate-600">
                    <li className="flex items-start gap-2">• Fundamentos de infusión intravenosa</li>
                    <li className="flex items-start gap-2">• Cálculo de dosis y velocidades de infusión</li>
                    <li className="flex items-start gap-2">• Farmacología de fármacos de uso intravenoso</li>
                    <li className="flex items-start gap-2">• Principios de asepsia y técnica estéril</li>
                    <li className="flex items-start gap-2">• Interpretación de alarmas y resolución de problemas</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 mb-4 text-lg">Habilidades prácticas requeridas</h3>
                  <ul className="space-y-3 text-slate-600">
                    <li className="flex items-start gap-2">• Cebado y carga correcta del cassette</li>
                    <li className="flex items-start gap-2">• Programación de infusiones simples y complejas</li>
                    <li className="flex items-start gap-2">• Cambio de líneas y contenedores</li>
                    <li className="flex items-start gap-2">• Respuesta a alarmas y situaciones de emergencia</li>
                    <li className="flex items-start gap-2">• Mantenimiento básico y limpieza del equipo</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t border-slate-200">
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-slate-700">
                      <span className="font-bold">Actualización recomendada:</span> Se recomienda capacitación anual 
                      o ante cualquier cambio en los protocolos institucionales o versiones del equipo.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECCIÓN 4: CONTEXTOS DE OPERACIÓN */}
          <section className="space-y-6">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-3xl font-bold text-slate-800">
                Contextos de operación
              </h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-linear-to-br from-purple-50 to-white p-6 rounded-xl border border-purple-100">
                <h3 className="font-bold text-slate-800 mb-3">Unidades de Cuidados Intensivos</h3>
                <p className="text-sm text-slate-600">
                  Mayor complejidad, infusiones múltiples, fármacos de alto riesgo, 
                  monitoreo continuo y respuesta inmediata a alarmas.
                </p>
              </div>
              
              <div className="bg-linear-to-br from-blue-50 to-white p-6 rounded-xl border border-blue-100">
                <h3 className="font-bold text-slate-800 mb-3">Emergencias</h3>
                <p className="text-sm text-slate-600">
                  Situaciones críticas, inicio rápido de infusiones, 
                  traslados intrahospitalarios y operación con batería.
                </p>
              </div>
              
              <div className="bg-linear-to-br from-green-50 to-white p-6 rounded-xl border border-green-100">
                <h3 className="font-bold text-slate-800 mb-3">Hospitalización general</h3>
                <p className="text-sm text-slate-600">
                  Infusiones prolongadas, antibióticos, analgesia, 
                  monitoreo periódico y menor complejidad.
                </p>
              </div>
            </div>
            
            <div className="mt-6 p-6 bg-amber-50 rounded-xl border-l-4 border-amber-500">
              <p className="text-sm text-amber-800">
                <span className="font-bold">Contexto rural o baja complejidad:</span> En instituciones sin unidades de cuidados intensivos, 
                el personal debe estar igualmente capacitado para operar el equipo en caso de pacientes críticos 
                que requieran infusión continua durante su traslado o estabilización.
              </p>
            </div>
          </section>

          {/* SECCIÓN 5: SEGURIDAD DEL PACIENTE */}
          <section className="space-y-6">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-3xl font-bold text-slate-800">
                Seguridad del paciente
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
                <h3 className="text-xl font-bold text-slate-700 mb-6 flex items-center gap-2">
                  <span className="w-2 h-6 bg-rose-500 rounded-full"></span>
                  Verificaciones obligatorias
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-rose-600 text-lg font-bold">1</span>
                    <div>
                      <span className="font-semibold text-slate-800">Paciente correcto</span>
                      <p className="text-sm text-slate-500">Verificar identidad mediante dos identificadores</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-rose-600 text-lg font-bold">2</span>
                    <div>
                      <span className="font-semibold text-slate-800">Fármaco correcto</span>
                      <p className="text-sm text-slate-500">Comparar con prescripción médica</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-rose-600 text-lg font-bold">3</span>
                    <div>
                      <span className="font-semibold text-slate-800">Dosis correcta</span>
                      <p className="text-sm text-slate-500">Verificar concentración, velocidad y volumen</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-rose-600 text-lg font-bold">4</span>
                    <div>
                      <span className="font-semibold text-slate-800">Vía correcta</span>
                      <p className="text-sm text-slate-500">Confirmar acceso venoso permeable</p>
                    </div>
                  </li>
                </ul>
              </div>
              
              <div className="bg-slate-800 text-white p-8 rounded-2xl">
                <h3 className="text-xl font-bold text-white mb-6">Eventos adversos a prevenir</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div>
                      <span className="font-semibold text-white">Sobredosis/infradosis</span>
                      <p className="text-sm text-slate-300">Por programación incorrecta</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div>
                      <span className="font-semibold text-white">Embolia gaseosa</span>
                      <p className="text-sm text-slate-300">Por aire en la línea</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div>
                      <span className="font-semibold text-white">Flebitis/infiltración</span>
                      <p className="text-sm text-slate-300">Por monitoreo insuficiente</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* SECCIÓN 6: RECOMENDACIONES GENERALES */}
          <section className="bg-slate-100 rounded-3xl p-10">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">
              Recomendaciones generales para operadores
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              <div className="flex items-start gap-3">
                <span className="text-blue-600 text-xl">✓</span>
                <p className="text-slate-700">Nunca operar el equipo sin formación previa</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-600 text-xl">✓</span>
                <p className="text-slate-700">Siempre verificar la programación antes de iniciar</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-600 text-xl">✓</span>
                <p className="text-slate-700">Responder a todas las alarmas de inmediato</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-600 text-xl">✓</span>
                <p className="text-slate-700">Mantener actualizada la capacitación</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-600 text-xl">✓</span>
                <p className="text-slate-700">Reportar cualquier mal funcionamiento del equipo</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-600 text-xl">✓</span>
                <p className="text-slate-700">Seguir protocolos institucionales</p>
              </div>
            </div>
            
            <div className="mt-10 text-center text-sm text-slate-500 border-t border-slate-300 pt-8">
              <p>
                Basado en manual de operación Plum A+ y recomendaciones de buenas prácticas en infusión continua.
              </p>
              <p className="mt-2">
                Material educativo - No reemplaza la formación institucional obligatoria.
              </p>
            </div>
          </section>

        </div>
      </div>
      <div className="min-h-screen bg-linear-to-b from-white to-gray-50 text-white">
      {/* ========== HEADER ========== */}
      {/* ========== NAVEGACIÓN DE SECCIONES ========== */}
      <div className="bg-gray-800/50 border-b border-gray-700 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-2 py-3">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`
                px-4 py-2 rounded-lg text-sm font-medium transition-all
                flex items-center space-x-2 whitespace-nowrap
                ${
                  activeSection === section.id
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }
              `}
              >
                <span>{section.icon}</span>
                <span>{section.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ========== CONTENIDO PRINCIPAL ========== */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* ===== SECCIÓN ON/OFF ===== */}
        {activeSection === "onoff" && (
          <section className="space-y-8">
            <div className="flex items-center space-x-4 mb-8">
              <div>
                <h2 className="text-3xl font-bold text-yellow-300">
                  Tecla [ENCENDIDO/APAGADO]
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Columna izquierda - Documentación */}
              <div className="space-y-6">
                <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
                  <h3 className="text-xl font-bold text-yellow-400 mb-4">
                    Descripción
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    La tecla [ON/OFF] se utiliza para controlar la alimentación
                    eléctrica del la bomba de Infusión.
                  </p>
                </div>

                <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
                  <h3 className="text-xl font-bold text-blue-800 mb-4">
                    NOTAS IMPORTANTES
                  </h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-start">
                      <span className="text-yellow-400 mr-2">•</span>
                      <span>
                        Todas las infusiones deben estar detenidas para poder
                        apagar el dispositivo.
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-yellow-400 mr-2">•</span>
                      <span>
                        Para confirmar el apagado correcto, no desconecte el
                        cable de alimentación hasta escuchar el "doble pitido"
                        (aproximadamente 5 segundos).
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-yellow-400 mr-2">•</span>
                      <span>
                        Si no se escucha el "doble pitido", la bomba se
                        encenderá automáticamente al detectar pérdida de
                        alimentación de corriente alterna.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
                  <h3 className="text-xl font-bold text-blue-700 mb-4">
                    Encendido
                  </h3>
                  <div className="space-y-4">
                    <p className="text-gray-300">
                      Presione para encender y verá la pantalla de Auto-pruebas
                      del Sistema.
                    </p>
                    <div className="bg-red-900/50 border-l-4 border-red-500 p-4">
                      <span className="font-bold text-red-300">
                        PRECAUCIÓN:
                      </span>
                      <p className="text-red-200 text-sm mt-1">
                        LA BOMBA DEBE INICIARSE INICIALMENTE CON ENERGÍA DE
                        CORRIENTE ALTERNA (AC), DE LO CONTRARIO EL PUERTO DE
                        DATOS PODRÍA NO FUNCIONAR CORRECTAMENTE.
                      </p>
                    </div>
                    <div className="bg-yellow-900/50 border-l-4 border-yellow-500 p-4">
                      <span className="font-bold text-yellow-300">NOTA:</span>
                      <p className="text-yellow-200 text-sm mt-1">
                        Si la batería está ausente o defectuosa, aparecerá
                        "Batería no instalada" con aviso "Continuar sin batería"
                        (solo con energía AC).
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Columna derecha - Simulación/Configuración */}
              <div className="space-y-6">
                <div className="bg-gray-800 p-6 rounded-xl border-2 border-yellow-500">
                  <h3 className="text-xl font-bold text-yellow-400 mb-6">
                    SIMULADOR - Botón ON/OFF
                  </h3>

                  <div className="flex flex-col items-center space-y-6">
                    <div className="transform scale-150">
                      <OnOff />
                    </div>

                    <div className="w-full bg-gray-900 p-4 rounded-lg">
                      <div className="text-sm text-gray-400 mb-2">
                        Estado actual:
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-white">
                          {isOn ? "ENCENDIDO" : "APAGADO"}
                        </span>
                        <div
                          className={`px-3 py-1 rounded-full text-xs ${isOn ? "bg-green-900 text-green-300" : "bg-gray-700 text-gray-400"}`}
                        >
                          {isOn ? "● Operativo" : "○ Standby"}
                        </div>
                      </div>
                    </div>

                    <div className="w-full bg-gray-900 p-4 rounded-lg">
                      <div className="text-sm text-gray-400 mb-3">
                        Estado de energía:
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Batería:</span>
                          <span
                            className={`font-bold ${batteryLevel > 20 ? "text-green-400" : "text-red-400"}`}
                          >
                            {batteryLevel}%
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Cargando:</span>
                          <span
                            className={
                              isCharging ? "text-green-400" : "text-gray-400"
                            }
                          >
                            {isCharging ? "SÍ" : "NO"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                  <h3 className="text-lg font-bold text-gray-300 mb-4">
                    Secuencia de apagado correcto:
                  </h3>
                  <ol className="list-decimal list-inside space-y-2 text-gray-400 text-sm">
                    <li>Verificar que no hay infusiones activas</li>
                    <li>Presionar [ON/OFF]</li>
                    <li>Esperar 5 segundos</li>
                    <li>Escuchar "doble pitido"</li>
                    <li>Desconectar AC (opcional)</li>
                  </ol>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ===== SECCIÓN START ===== */}
        {activeSection === "start" && (
          <section className="space-y-8">
            <div className="flex items-center space-x-4 mb-8">
              <div>
                <h2 className="text-3xl font-bold text-green-300">
                  Tecla [INICIAR]
                </h2>
                <p className="text-gray-400">
                  Comienzo de infusión y confirmación final de programación
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
                  <h3 className="text-xl font-bold text-green-400 mb-4">
                    Función principal
                  </h3>
                  <p className="text-gray-300">
                    La tecla [START] se utiliza para comenzar la infusión y como
                    confirmación final de la programación.
                  </p>
                  <div className="mt-4 p-4 bg-gray-900 rounded-lg">
                    <span className="text-blue-400 font-bold">NOTA:</span>
                    <p className="text-gray-400 text-sm mt-1">
                      El Indicador de Flujo de Líquido del canal programado
                      parpadeará para indicar bombeo.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800 p-6 rounded-xl border-2 border-green-500">
                <h3 className="text-xl font-bold text-green-400 mb-6">
                  SIMULADOR - Botón START
                </h3>
                <div className="flex flex-col items-center space-y-6">
                  <div className="transform scale-150">
                    <Start />
                  </div>
                  <div className="w-full bg-gray-900 p-4 rounded-lg">
                    <div className="text-sm text-gray-400 mb-2">
                      Estado Línea A:
                    </div>
                    <div className="flex justify-between items-center">
                      <span
                        className={
                          lineA.status === "infusing"
                            ? "text-green-400 font-bold"
                            : "text-gray-400"
                        }
                      >
                        {lineA.status === "infusing"
                          ? "● INFUNDIENDO"
                          : "○ DETENIDA"}
                      </span>
                      <span className="text-sm">
                        {lineA.rate.toFixed(1)} mL/h
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ===== SECCIÓN STOP ===== */}
        {activeSection === "stop" && (
          <section className="space-y-8">
            <div className="flex items-center space-x-4 mb-8">
              <div>
                <h2 className="text-3xl font-bold text-red-300">
                  Tecla [DETENER]
                </h2>
                <p className="text-gray-400">
                  Detención de entrega actual en una o ambas líneas
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
                  <h3 className="text-xl font-bold text-red-400 mb-4">
                    Funciones
                  </h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-start">
                      <span className="text-red-400 mr-2">•</span>
                      <span>Detener entrega actual en una línea</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-400 mr-2">•</span>
                      <span>
                        Usar con teclas suaves para detener ambas líneas
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-400 mr-2">•</span>
                      <span>
                        V[A]/V[B] + STOP → Muestra pantalla de programación
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-400 mr-2">•</span>
                      <span>
                        Borrar TODAS configuraciones al cambiar paciente
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-800 p-6 rounded-xl border-2 border-red-500">
                <h3 className="text-xl font-bold text-red-400 mb-6">
                  SIMULADOR - Botón STOP
                </h3>
                <div className="flex flex-col items-center space-y-6">
                  <div className="transform scale-150">
                    <Stop />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ===== SECCIÓN SILENCE ===== */}
        {activeSection === "silence" && (
          <section className="space-y-8">
            <div className="flex items-center space-x-4 mb-8">
              <div>
                <h2 className="text-3xl font-bold text-blue-300">
                  Tecla [SILENCE]
                </h2>
                <p className="text-gray-400">
                  Silenciamiento de alarmas audibles
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
                  <h3 className="text-xl font-bold text-blue-400 mb-4">
                    Función
                  </h3>
                  <p className="text-gray-300">
                    Silencia una alarma audible durante las acciones para
                    corregir su causa.
                  </p>
                  <div className="mt-4 p-4 bg-gray-900 rounded-lg">
                    <span className="text-yellow-400 font-bold">KVO:</span>
                    <p className="text-gray-400 text-sm mt-1">
                      Al completar VTBI, cambia a modo KVO (1.0 mL/h o menos)
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800 p-6 rounded-xl border-2 border-blue-500">
                <h3 className="text-xl font-bold text-blue-400 mb-6">
                  SIMULADOR - Botón SILENCE
                </h3>
                <div className="flex flex-col items-center space-y-6">
                  <div className="transform scale-150">
                    <Silence />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ===== SECCIÓN SELECT ===== */}
        {activeSection === "select" && (
          <section className="space-y-8">
            <div className="flex items-center space-x-4 mb-8">
              <div>
                <h2 className="text-3xl font-bold text-purple-300">
                  Tecla [SELECT]
                </h2>
                <p className="text-gray-400">
                  Navegación entre campos de programación
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
                  <h3 className="text-xl font-bold text-purple-400 mb-4">
                    Funciones principales
                  </h3>
                  <ul className="space-y-2 text-gray-300">
                    <li>• Mover cursor entre campos</li>
                    <li>• Resaltar fármacos en lista</li>
                    <li>• Cambiar unidades de medida</li>
                    <li>• Navegar entre Línea A y B</li>
                    <li>• Seleccionar opciones</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-800 p-6 rounded-xl border-2 border-purple-500">
                <h3 className="text-xl font-bold text-purple-400 mb-6">
                  SIMULADOR - Botón SELECT
                </h3>
                <div className="flex flex-col items-center space-y-6">
                  <div className="transform scale-100">
                    <Select />
                  </div>
                  <div className="w-full bg-gray-900 p-4 rounded-lg">
                    <div className="text-sm text-gray-400 mb-2">
                      Campo actual:
                    </div>
                    <div className="text-lg font-bold text-purple-400 text-center">
                      Tasa Línea A
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ===== SECCIÓN TECLADO NUMÉRICO ===== */}
        {activeSection === "numeric" && (
          <section className="space-y-8">
            <div className="flex items-center space-x-4 mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-300">
                  Teclas Numéricas
                </h2>
                <p className="text-gray-400">
                  Ingreso de valores en campos resaltados
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
                  <h3 className="text-xl font-bold text-gray-400 mb-4">
                    Descripción
                  </h3>
                  <p className="text-gray-300">
                    Las teclas numéricas se utilizan para ingresar valores en
                    cualquier campo resaltado que requiera datos numéricos.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-800/50 p-4 rounded-lg">
                    <span className="text-lg font-bold text-blue-400">
                      CLEAR
                    </span>
                    <p className="text-sm text-gray-400">
                      Borra campo numérico resaltado
                    </p>
                  </div>
                  <div className="bg-gray-800/50 p-4 rounded-lg">
                    <span className="text-lg font-bold text-yellow-400">
                      PUNTO .
                    </span>
                    <p className="text-sm text-gray-400">
                      Números decimales (1.2 mL)
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800 p-6 rounded-xl border-2 border-gray-600">
                <h3 className="text-xl font-bold text-gray-400 mb-6">
                  SIMULADOR - Teclado Numérico
                </h3>
                <NumericKeys />
              </div>
            </div>
          </section>
        )}

        {/* ===== SECCIÓN SOFTKEYS ===== */}
        {activeSection === "softkeys" && (
          <section className="space-y-8">
            <div className="flex items-center space-x-4 mb-8">
              <div>
                <h2 className="text-3xl font-bold text-green-300">
                  Teclas Suaves (Softkeys)
                </h2>
                <p className="text-gray-400">
                  Funciones dinámicas según contexto
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
                  <h3 className="text-xl font-bold text-green-400 mb-4">
                    Funciones dinámicas
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-900 p-2 rounded text-center">
                      ▲ [A]
                    </div>
                    <div className="bg-gray-900 p-2 rounded text-center">
                      ▲ [B]
                    </div>
                    <div className="bg-gray-900 p-2 rounded text-center">
                      ▲ [Sí]
                    </div>
                    <div className="bg-gray-900 p-2 rounded text-center">
                      ▲ [No]
                    </div>
                    <div className="bg-gray-900 p-2 rounded text-center">
                      ▲ [Elegir]
                    </div>
                    <div className="bg-gray-900 p-2 rounded text-center">
                      ▲ [Cancelar]
                    </div>
                    <div className="bg-gray-900 p-2 rounded text-center">
                      ▲ [Terapia]
                    </div>
                    <div className="bg-gray-900 p-2 rounded text-center">
                      ▲ [Opciones]
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800 p-6 rounded-xl border-2 border-green-500">
                <h3 className="text-xl font-bold text-green-400 mb-6">
                  SIMULADOR - Softkeys
                </h3>
                <SoftkeysGroup />
              </div>
            </div>
          </section>
        )}

        {/* ===== SECCIÓN INDICADORES ===== */}
        {activeSection === "indicators" && (
          <section className="space-y-8">
            <div className="flex items-center space-x-4 mb-8">
              <div>
                <h2 className="text-3xl font-bold text-blue-300">
                  Indicadores
                </h2>
                <p className="text-gray-400">Estado visual del dispositivo</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Indicador de Carga */}
              <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <h3 className="text-lg font-bold text-yellow-400 mb-4">
                  Carga/Línea
                </h3>
                <div className="flex justify-center mb-4">
                  <ChargeIndicator />
                </div>
                <p className="text-sm text-gray-400 text-center">
                  LED verde = Cargando
                </p>
              </div>

              {/* Indicador de Batería */}
              <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <h3 className="text-lg font-bold text-green-400 mb-4">
                  Batería
                </h3>
                <div className="flex justify-center mb-4">
                  <BatteryCapacitySymbol />
                </div>
                <p className="text-sm text-gray-400 text-center">
                  Nivel actual: {batteryLevel}%
                </p>
              </div>

              {/* Indicadores de Fluido */}
              <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <h3 className="text-lg font-bold text-blue-400 mb-4">
                  Gota de Fluido
                </h3>
                <div className="mb-4">
                  <FluidIndicators />
                </div>
                <div className="text-xs text-gray-400 space-y-1">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                    <span>Parpadea = Infundiendo</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-300 rounded-full mr-2"></div>
                    <span>Fijo = Programada</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-gray-600 rounded-full mr-2"></div>
                    <span>Apagado = Inactiva</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ===== SECCIÓN PANEL TRASERO ===== */}
        {activeSection === "rear" && (
          <section className="space-y-8">
            <div className="flex items-center space-x-4 mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-300">
                  Panel Trasero
                </h2>
                <p className="text-gray-400">Controles físicos y conectores</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Control de Audio */}
              <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <h3 className="text-lg font-bold text-blue-400 mb-6">
                  🔊 Nivel de Audio
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => handleAudioChange(audioLevel - 10)}
                      className="w-10 h-10 bg-gray-700 rounded-full hover:bg-gray-600 flex items-center justify-center"
                    >
                      ➖
                    </button>
                    <div className="flex-1 mx-4">
                      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-linear-to-r from-blue-500 to-purple-500"
                          style={{ width: `${audioLevel}%` }}
                        />
                      </div>
                    </div>
                    <button
                      onClick={() => handleAudioChange(audioLevel + 10)}
                      className="w-10 h-10 bg-gray-700 rounded-full hover:bg-gray-600 flex items-center justify-center"
                    >
                      ➕
                    </button>
                  </div>
                  <div className="text-center text-sm text-gray-400">
                    Nivel actual: {audioLevel}%
                  </div>
                </div>
              </div>

              {/* Bloqueo de Teclado */}
              <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <h3 className="text-lg font-bold text-yellow-400 mb-6">
                  🔒 Bloqueo de Teclado
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Estado:</span>
                    <button
                      onClick={() => setKeypadLocked(!keypadLocked)}
                      className={`
                      relative w-16 h-8 rounded-full transition-all
                      ${keypadLocked ? "bg-red-600" : "bg-gray-600"}
                    `}
                    >
                      <div
                        className={`
                      absolute top-1 w-6 h-6 bg-white rounded-full transition-all
                      ${keypadLocked ? "left-9" : "left-1"}
                    `}
                      />
                    </button>
                  </div>
                  <div className="bg-gray-900 p-3 rounded-lg">
                    <div className="text-xs text-gray-400 mb-2">
                      Contraseña de bloqueo:
                    </div>
                    <div className="font-mono text-lg text-center text-green-400">
                      [ . ] → 9 → 6 → 3
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {[".", "9", "6", "3"].map((key) => (
                      <button
                        key={key}
                        onClick={() => handlePasswordInput(key)}
                        className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 rounded"
                      >
                        {key}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Conectores */}
              <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <h3 className="text-lg font-bold text-purple-400 mb-6">
                  Conectores
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between p-3 bg-gray-900 rounded-lg">
                    <span>Nurse Call Relay</span>
                    <span className="text-xs text-gray-400">
                      Notificación remota
                    </span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-900 rounded-lg">
                    <span>RS-232 DataPort</span>
                    <span className="text-xs text-gray-400">
                      Comunicación host
                    </span>
                  </div>
                </div>
              </div>

              {/* Lector Código Barras */}
              <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <h3 className="text-lg font-bold text-green-400 mb-6">
                  Barcode Wand
                </h3>
                <div className="space-y-4">
                  <button
                    onClick={() => setWandActive(!wandActive)}
                    className={`
                    w-full py-3 rounded-lg font-bold transition-all
                    ${wandActive ? "bg-green-700 text-white animate-pulse" : "bg-blue-600 hover:bg-blue-700 text-white"}
                  `}
                  >
                    {wandActive ? "WAND ACTIVE" : "Activar Lector"}
                  </button>
                  {wandActive && (
                    <div className="bg-gray-900 p-4 rounded-lg">
                      <div className="text-xs text-gray-400 mb-2">
                        "Deslice la punta del lector a través de todo el código
                        de barras, de punto a punto"
                      </div>
                      <div className="flex space-x-1 justify-center py-2">
                        {[...Array(20)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-1 ${Math.random() > 0.5 ? "h-8" : "h-4"} bg-white`}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
      </div>
    </div> 
  );
};

export default operador;
