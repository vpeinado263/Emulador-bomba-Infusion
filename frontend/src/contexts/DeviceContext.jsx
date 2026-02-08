import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

const DeviceContext = createContext();

export const useDevice = () => useContext(DeviceContext);

export const DeviceProvider = ({ children }) => {
  // ============= ESTADOS BÁSICOS (Sección 3) =============
  const [isOn, setIsOn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [inserted, setInserted] = useState(false);
  const [closed, setClosed] = useState(false);
  const [shuttingDown, setShuttingDown] = useState(false);
  const [showBatteryWarning, setShowBatteryWarning] = useState(false);
  const [systemTestProgress, setSystemTestProgress] = useState(0);
  const [acPowerLost, setAcPowerLost] = useState(false);

  // ============= ESTADOS DE INFUSIÓN (Sección 4) =============
  // Línea A (principal)
  const [lineA, setLineA] = useState({
    status: "idle", // idle, loading, primed, infusing, paused, completed
    rate: 0, // mL/h
    vtbi: 100, // Volume To Be Infused (mL)
    volumeInfused: 0, // mL
    drug: null,
    concentration: null,
    mode: "simple", // simple, dose, piggyback, concurrent
    programmedTime: null, // para inicio diferido
    kvoRate: 1, // Keep Vein Open rate (mL/h)
  });

  // Línea B (secundaria/concurrente)
  const [lineB, setLineB] = useState({
    status: "idle",
    rate: 0,
    vtbi: 0,
    volumeInfused: 0,
    drug: null,
    concentration: null,
    mode: "idle",
    isPiggyback: false,
  });

  // ============= ESTADOS DEL SISTEMA (Sección 2) =============
  const [batteryLevel, setBatteryLevel] = useState(85); // %
  const [isCharging, setIsCharging] = useState(false);
  const [pressure] = useState({
    downstream: 0, // mmHg
    upstream: 0,
    maxLimit: 600, // según manual
  });

  // ============= ESTADO KVO (Keep Vein Open) =============
  const [kvoMode, setKvoMode] = useState({
    active: false,
    rate: 1.0,
    originalRate: null,
    startTime: null,
  });

  // ============= SISTEMA DE ALARMAS (Sección 7) =============
  const [alarms, setAlarms] = useState([]);
  const [alarmSilenced, setAlarmSilenced] = useState(false);
  const [doorOpen, setDoorOpen] = useState(false);
  const [airInLine, setAirInLine] = useState(false);
  const [occlusion, setOcclusion] = useState(false);

  // ============= CONFIGURACIONES (Sección 6) =============
  const [settings, setSettings] = useState({
    screenBrightness: 80,
    contrast: 50,
    soundVolume: 70,
    language: "es",
    units: "mL",
    maxRateLimit: 999.9, // límite configurable
    enableDrugLibrary: true,
    autoKVO: true,
  });

  // ============= ESTADOS DE TERAPIA (Sección 5) =============
  const [therapy, setTherapy] = useState({
    mode: "volume", // volume, doseA, doseB, multiStep
    patientWeight: 70, // kg
    doseRate: 0, // mcg/kg/min o mg/min
    loadingDose: {
      enabled: false,
      amount: 0,
      time: 0,
      administered: false,
    },
    multiStep: {
      steps: [],
      currentStep: 0,
    },
  });

  // ============= DATOS DE FÁRMACOS (Sección 12) =============
  const [drugLibrary, setDrugLibrary] = useState(null);
  const [selectedDrug, setSelectedDrug] = useState(null);

  // ============= FUNCIONES DE ENCENDIDO (Sección 4.1-4.2) =============
  const togglePower = useCallback(() => {
    if (!isOn) {
      // ============ ENCENDIDO ============

      // PRECAUCIÓN del manual: Debe iniciar con AC
      if (!isCharging && batteryLevel < 10) {
        setAlarms((prev) => [
          ...prev,
          {
            id: "AC_POWER_REQUIRED",
            message: "Conecte a corriente AC para encender",
            priority: "WARNING",
            timestamp: new Date(),
          },
        ]);
        return; // No permite encender
      }

      // NOTA del manual: Batería ausente/defectuosa
      if (batteryLevel <= 5) {
        setShowBatteryWarning(true);
        // Continuamos igual, pero mostramos advertencia
      }

      setLoading(true);
      setSystemTestProgress(0);

      // Simular auto-pruebas (3 segundos como en manual)
      const testInterval = setInterval(() => {
        setSystemTestProgress((prev) => {
          if (prev >= 100) {
            clearInterval(testInterval);
            setIsOn(true);
            setLoading(false);
            setSystemTestProgress(0);
            return 100;
          }
          return prev + 33; // 33% cada segundo
        });
      }, 1000);
    } else {
      // ============ APAGADO ============

      // NOTA del manual: Todas las infusiones deben estar detenidas
      if (lineA.status === "infusing" || lineB.status === "infusing") {
        setAlarms((prev) => [
          ...prev,
          {
            id: "INFUSION_ACTIVE",
            message: "Detenga todas las infusiones antes de apagar",
            priority: "WARNING",
            timestamp: new Date(),
          },
        ]);
        return; // No permite apagar
      }

      // NOTA del manual: "doble pitido" de confirmación
      setShuttingDown(true);

      // Esperar 5 segundos para el doble pitido
      setTimeout(() => {
        setIsOn(false);
        setShuttingDown(false);
        setShowBatteryWarning(false);

        // NOTA: Si se pierde AC durante estos 5 segundos,
        // la bomba se enciende automáticamente
      }, 5000);
    }
  }, [isOn, isCharging, batteryLevel, lineA.status, lineB.status]);

  // ============= FUNCIONES DE INFUSIÓN (Sección 4.3) =============
  const startInfusion = useCallback(
    (line = "A") => {
      if (line === "A") {
        // Verificaciones según el manual
        if (!isOn) {
          setAlarms((prev) => [
            ...prev,
            {
              id: "DEVICE_OFF",
              message: "Dispositivo apagado",
              priority: "WARNING",
              timestamp: new Date(),
            },
          ]);
          return;
        }

        if (!inserted || !closed) {
          setAlarms((prev) => [
            ...prev,
            {
              id: "LINE_NOT_READY",
              message: "Inserte y cierre el cassette primero",
              priority: "WARNING",
              timestamp: new Date(),
            },
          ]);
          return;
        }

        if (lineA.rate <= 0 || lineA.vtbi <= 0) {
          setAlarms((prev) => [
            ...prev,
            {
              id: "INVALID_PARAMS",
              message: "Programe tasa y volumen primero",
              priority: "WARNING",
              timestamp: new Date(),
            },
          ]);
          return;
        }

        // NOTA del manual: START también es confirmación final de programación
        // Aquí podríamos guardar la programación como confirmada

        // Cambiar estado según situación actual
        const newStatus = lineA.status === "paused" ? "infusing" : "infusing";

        setLineA((prev) => ({
          ...prev,
          status: newStatus,
          startTime: new Date(), // Agregar tiempo de inicio
          confirmed: true, // Marcar programación como confirmada
        }));

        setStep(3); // Infusión en progreso

        // NOTA: El indicador de flujo deberá parpadear
        // Esto lo manejaremos con un estado adicional
      } else if (line === "B") {
        // Similar lógica para línea B
        setLineB((prev) => ({
          ...prev,
          status: "infusing",
          startTime: new Date(),
        }));
      }
    },
    [isOn, inserted, closed, lineA.rate, lineA.vtbi, lineA.status],
  );

  const stopInfusion = useCallback(
    (line = "A", showProgrammingScreen = false) => {
      if (line === "A") {
        // Verificar que realmente esté infundiendo o pausada
        if (lineA.status === "infusing" || lineA.status === "paused") {
          setLineA((prev) => ({
            ...prev,
            status: "paused",
            pausedAt: new Date(), // Guardar cuando se pausó
          }));

          // NOTA del manual: Si V[A] está seleccionado antes de STOP,
          // muestra pantalla de programación
          if (showProgrammingScreen) {
            setCurrentScreen("programming");
          }
        }
      } else if (line === "B") {
        if (lineB.status === "infusing" || lineB.status === "paused") {
          setLineB((prev) => ({
            ...prev,
            status: "paused",
            pausedAt: new Date(),
          }));

          if (showProgrammingScreen) {
            setCurrentScreen("programming");
          }
        }
      }

      // Verificar si ambas están pausadas para cambiar estado general
      if (
        (line === "A" && lineB.status !== "infusing") ||
        (line === "B" && lineA.status !== "infusing")
      ) {
        setStep(5); // Estado de pausa
      }
    },
    [lineA.status, lineB.status],
  );

  // ============= FUNCIONES DE TITULACIÓN (Sección 4.4) =============
  const titrate = useCallback(
    (line, newRate) => {
      if (line === "A") {
        setLineA((prev) => {
          if (prev.status !== "infusing") return prev;

          // Validar límites de tasa
          const validatedRate = Math.min(
            Math.max(newRate, 0.1),
            settings.maxRateLimit,
          );

          return { ...prev, rate: validatedRate };
        });
      }
    },
    [settings.maxRateLimit],
  );

  // ============= FUNCIONES KVO (Según manual SILENCE) =============
  const handleKVOTransition = useCallback(() => {
    if (lineA.status === "infusing" && lineA.volumeInfused >= lineA.vtbi) {
      const kvoRate = Math.min(lineA.rate, 1.0);

      setLineA((prev) => ({
        ...prev,
        rate: kvoRate,
        status: "kvo",
        kvoActive: true,
      }));

      setKvoMode({
        active: true,
        rate: kvoRate,
        originalRate: lineA.rate,
        startTime: new Date(),
      });

      // Alarma parpadeante según manual
      setAlarms((prev) => [
        ...prev,
        {
          id: "VTBI_COMPLETE_FLASHING",
          message: "Línea A VTBI completado - Modo KVO activo",
          priority: "ADVISORY",
          timestamp: new Date(),
          requiresSilence: true,
          flashing: true,
        },
      ]);
    }
  }, [lineA]);

  // ============= FUNCIÓN COMPLETA SILENCE =============
  const handleSilenceAlarm = useCallback(() => {
    setAlarmSilenced(true);

    // Si hay alarma de VTBI completado, aplicar KVO
    const vtbiCompleteAlarm = alarms.find(
      (alarm) =>
        alarm.id === "VTBI_COMPLETE_FLASHING" ||
        alarm.id === "INFUSION_COMPLETE",
    );

    if (vtbiCompleteAlarm && settings.autoKVO) {
      handleKVOTransition();
    }

    // Temporizador para reactivar alarmas
    setTimeout(() => setAlarmSilenced(false), 120000); // 2 minutos
  }, [alarms, settings.autoKVO, handleKVOTransition]);

  // ============= INFUSIÓN PIGGYBACK (Sección 4.5) =============
  const setupPiggyback = useCallback((drug, volume, rate, priority = "B") => {
    if (priority === "B") {
      setLineB((prev) => ({
        ...prev,
        drug,
        vtbi: volume,
        rate,
        mode: "piggyback",
        isPiggyback: true,
        status: "primed",
      }));

      // Configurar línea A para KVO durante piggyback
      setLineA((prev) => ({
        ...prev,
        kvoRate: 1,
        piggybackPending: true,
      }));
    }
  }, []);

  // ============= INFUSIÓN CONCURRENTE (Sección 4.6) =============
  const setupConcurrent = useCallback(
    (lineBParams) => {
      // Validar según Sección 1.4.3 (Precauciones de flujo concurrente)
      const totalRate = lineA.rate + lineBParams.rate;

      if (totalRate > settings.maxRateLimit) {
        setAlarms((prev) => [
          ...prev,
          {
            id: "RATE_LIMIT_EXCEEDED",
            message: `Tasa total ${totalRate} excede límite ${settings.maxRateLimit}`,
            priority: "WARNING",
            timestamp: new Date(),
          },
        ]);
        return;
      }

      setLineB((prev) => ({
        ...prev,
        ...lineBParams,
        mode: "concurrent",
        isPiggyback: false,
        status: "primed",
      }));
    },
    [lineA.rate, settings.maxRateLimit],
  );

  // ============= CÁLCULO DE DOSIS (Sección 5) =============
  const calculateDose = useCallback((params) => {
    const { patientWeight, concentration, doseRate, units } = params;

    if (units === "mcg/kg/min") {
      // mcg/kg/min → mL/h
      const rateMlPerH = (doseRate * patientWeight * 60) / concentration;
      return {
        rate: parseFloat(rateMlPerH.toFixed(1)),
        calculatedAt: new Date(),
        parameters: params,
      };
    } else if (units === "mg/min") {
      // mg/min → mL/h
      const rateMlPerH = (doseRate * 60 * 1000) / concentration;
      return {
        rate: parseFloat(rateMlPerH.toFixed(1)),
        calculatedAt: new Date(),
        parameters: params,
      };
    }

    return null;
  }, []);

  // ============= SISTEMA DE ALARMAS (Sección 7) =============
  const checkAlarms = useCallback(() => {
    const newAlarms = [];

    // Alarmas de batería (Sección 1.4.5)
    if (batteryLevel <= 15 && !isCharging) {
      newAlarms.push({
        id: "BATTERY_LOW",
        message: `Batería baja: ${batteryLevel.toFixed(0)}%`,
        priority: batteryLevel <= 10 ? "CRITICAL" : "WARNING",
        timestamp: new Date(),
      });
    }

    // Alarmas de oclusión (Sección 7.2)
    if (pressure.downstream > pressure.maxLimit * 0.8) {
      setOcclusion(true);
      newAlarms.push({
        id: "OCCLUSION",
        message: `Oclusión detectada: ${pressure.downstream}mmHg`,
        priority: "CRITICAL",
        timestamp: new Date(),
      });
    } else {
      setOcclusion(false);
    }

    // Aire en línea (Sección 7.2)
    if (airInLine) {
      newAlarms.push({
        id: "AIR_IN_LINE",
        message: "Aire detectado en línea",
        priority: "CRITICAL",
        timestamp: new Date(),
      });
    }

    // VTBI bajo (Sección 7.1)
    if (lineA.status === "infusing") {
      const remaining = lineA.vtbi - lineA.volumeInfused;
      if (remaining <= 10) {
        // mL
        newAlarms.push({
          id: "VTBI_LOW",
          message: `VTBI bajo: ${remaining.toFixed(0)}mL restantes`,
          priority: "ADVISORY",
          timestamp: new Date(),
        });
      }

      if (remaining <= 0) {
        setLineA((prev) => ({ ...prev, status: "completed" }));
        newAlarms.push({
          id: "INFUSION_COMPLETE",
          message: "Infusión completada",
          priority: "ADVISORY",
          timestamp: new Date(),
        });
      }
    }

    // Puerta abierta (Sección 3.3)
    if (
      doorOpen &&
      (lineA.status === "infusing" || lineB.status === "infusing")
    ) {
      newAlarms.push({
        id: "DOOR_OPEN",
        message: "Puerta abierta durante infusión",
        priority: "CRITICAL",
        timestamp: new Date(),
      });
    }

    // Agregar solo alarmas nuevas
    setAlarms((prev) => {
      const existingIds = prev.map((a) => a.id);
      const uniqueNewAlarms = newAlarms.filter(
        (a) => !existingIds.includes(a.id),
      );
      return [...prev, ...uniqueNewAlarms];
    });
  }, [batteryLevel, isCharging, pressure, airInLine, lineA, lineB, doorOpen]);

  const silenceAlarm = useCallback(() => {
    setAlarmSilenced(true);
    setTimeout(() => setAlarmSilenced(false), 120000); // Silencio por 2 minutos
  }, []);

  // ============= SIMULACIÓN DE INFUSIÓN =============
  useEffect(() => {
    let infusionInterval;

    if (lineA.status === "infusing" && isOn) {
      infusionInterval = setInterval(() => {
        setLineA((prev) => {
          if (prev.volumeInfused >= prev.vtbi) {
            // Verificar si debemos aplicar KVO automáticamente
            if (settings.autoKVO) {
              const kvoRate = Math.min(prev.rate, 1.0);

              setKvoMode({
                active: true,
                rate: kvoRate,
                originalRate: prev.rate,
                startTime: new Date(),
              });

              // Crear alarma parpadeante
              setAlarms((prevAlarms) => [
                ...prevAlarms,
                {
                  id: "VTBI_COMPLETE_FLASHING",
                  message: "Línea A VTBI completado",
                  priority: "ADVISORY",
                  timestamp: new Date(),
                  requiresSilence: true,
                  flashing: true,
                },
              ]);

              return {
                ...prev,
                status: "kvo",
                rate: kvoRate,
              };
            } else {
              setAlarms((prevAlarms) => [
                ...prevAlarms,
                {
                  id: "INFUSION_COMPLETE",
                  message: "Infusión completada",
                  priority: "ADVISORY",
                  timestamp: new Date(),
                  flashing: true,
                },
              ]);

              return { ...prev, status: "completed" };
            }
          }

          const newVolume = prev.volumeInfused + prev.rate / 3600; // mL por segundo
          return { ...prev, volumeInfused: newVolume };
        });

        setLineB((prev) => {
          if (prev.status === "infusing" && prev.volumeInfused < prev.vtbi) {
            const newVolume = prev.volumeInfused + prev.rate / 3600;
            return { ...prev, volumeInfused: newVolume };
          }
          return prev;
        });
      }, 1000);
    }

    return () => clearInterval(infusionInterval);
  }, [lineA.status, lineB.status, isOn, settings.autoKVO]);
  // ============= SIMULACIÓN DE BATERÍA =============
  useEffect(() => {
    let batteryInterval;

    if (isOn && !isCharging) {
      batteryInterval = setInterval(() => {
        setBatteryLevel((prev) => {
          const decrement =
            lineA.status === "infusing" || lineB.status === "infusing"
              ? 0.15
              : 0.05;
          const newLevel = prev - decrement;

          if (newLevel <= 0) {
            // Apagado por batería agotada
            setIsOn(false);
            setAlarms((prev) => [
              ...prev,
              {
                id: "BATTERY_DEAD",
                message: "Batería agotada - Equipo apagado",
                priority: "CRITICAL",
                timestamp: new Date(),
              },
            ]);
            return 0;
          }

          return parseFloat(newLevel.toFixed(1));
        });
      }, 60000); // Cada minuto
    } else if (isCharging) {
      batteryInterval = setInterval(() => {
        setBatteryLevel((prev) => {
          if (prev >= 100) {
            setIsCharging(false);
            return 100;
          }
          return parseFloat((prev + 5).toFixed(1)); // Carga rápida
        });
      }, 30000); // Cada 30 segundos
    }

    return () => clearInterval(batteryInterval);
  }, [isOn, isCharging, lineA.status, lineB.status]);

  // ============= MONITOREO DE ALARMAS =============
  useEffect(() => {
    if (!isOn) return;

    const alarmInterval = setInterval(() => {
      checkAlarms();
    }, 5000); // Revisar alarmas cada 5 segundos

    return () => clearInterval(alarmInterval);
  }, [isOn, checkAlarms]);

  // ============= FUNCIONES DE CONFIGURACIÓN (Sección 6.6) =============
  const updateSettings = useCallback((newSettings) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  }, []);

  // ============= FUNCIONES DE LIMPIEZA (Sección 4.10) =============
  const clearAllSettings = useCallback(() => {
    setLineA({
      status: "idle",
      rate: 0,
      vtbi: 100,
      volumeInfused: 0,
      drug: null,
      concentration: null,
      mode: "simple",
      programmedTime: null,
      kvoRate: 1,
    });

    setLineB({
      status: "idle",
      rate: 0,
      vtbi: 0,
      volumeInfused: 0,
      drug: null,
      concentration: null,
      mode: "idle",
      isPiggyback: false,
    });

    setTherapy({
      mode: "volume",
      patientWeight: 70,
      doseRate: 0,
      loadingDose: {
        enabled: false,
        amount: 0,
        time: 0,
        administered: false,
      },
      multiStep: {
        steps: [],
        currentStep: 0,
      },
    });

    setAlarms((prev) => [
      ...prev,
      {
        id: "SETTINGS_CLEARED",
        message: "Configuraciones borradas",
        priority: "ADVISORY",
        timestamp: new Date(),
      },
    ]);
  }, []);

  // ============= VALOR DE RETORNO =============
  return (
    <DeviceContext.Provider
      value={{
        // Estados básicos
        isOn,
        loading,
        step,
        setStep,
        inserted,
        setInserted,
        closed,
        setClosed,
        shuttingDown, // <-- AGREGADO
        showBatteryWarning, // <-- AGREGADO
        systemTestProgress, // <-- AGREGADO
        acPowerLost, // <-- AGREGADO
        setShowBatteryWarning, // <-- AGREGARDO (para cerrar el modal)

        // Estados de infusión
        lineA,
        lineB,
        setLineA,
        setLineB,

        // Estados del sistema
        batteryLevel,
        isCharging,
        setIsCharging,
        pressure,
        doorOpen,
        setDoorOpen,
        airInLine,
        setAirInLine,
        occlusion,
        setBatteryLevel, // <-- AGREGAR (para tests)

        // Alarmas
        alarms,
        setAlarms,
        alarmSilenced,
        silenceAlarm,
        silenceAlarm: handleSilenceAlarm, // <-- Usar la nueva función

        // Configuraciones
        settings,
        updateSettings,

        // Terapias
        therapy,
        setTherapy,

        // Fármacos
        drugLibrary,
        setDrugLibrary,
        selectedDrug,
        setSelectedDrug,

        // Funciones principales
        togglePower,
        startInfusion,
        stopInfusion,
        titrate,
        setupPiggyback,
        setupConcurrent,
        calculateDose,
        clearAllSettings,

        // Funciones de utilidad
        checkAlarms,
        handleKVOTransition, // <-- Exportar función KVO
      }}
    >
      {children}
    </DeviceContext.Provider>
  );
};

// Helper para prioridades de alarmas
export const ALARM_PRIORITIES = {
  CRITICAL: "CRITICAL", // Requiere acción inmediata
  WARNING: "WARNING", // Requiere atención pronto
  ADVISORY: "ADVISORY", // Informativa
};

// Helper para estados de línea
export const LINE_STATUS = {
  IDLE: "idle",
  LOADING: "loading",
  PRIMED: "primed",
  INFUSING: "infusing",
  PAUSED: "paused",
  COMPLETED: "completed",
  ALARM: "alarm",
};
