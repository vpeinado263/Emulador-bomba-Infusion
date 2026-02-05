import { createContext, useContext, useState, useEffect } from "react";

const DeviceContext = createContext();

export const useDevice = () => useContext(DeviceContext);

export const DeviceProvider = ({ children }) => {
  const [isOn, setIsOn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [inserted, setInserted] = useState(false);
  const [closed, setClosed] = useState(false);

  // Nuevos estados para infusión
  const [rate, setRate] = useState(0); // mL/h
  const [volumeInfused, setVolumeInfused] = useState(0); // mL
  const [volumeToInfuse, setVolumeToInfuse] = useState(100); // mL objetivo
  const [batteryLevel, setBatteryLevel] = useState(85); // %
  const [isCharging, setIsCharging] = useState(false);
  const [alarms, setAlarms] = useState([]);

  // Función original que faltaba
  const togglePower = () => {
    if (!isOn) {
      setLoading(true);
      setTimeout(() => {
        setIsOn(true);
        setLoading(false);
        setStep(1);
      }, 3000);
    } else {
      setIsOn(false);
      setLoading(false);
      setStep(0);
      setInserted(false);
      setClosed(false);
      setRate(0);
      setVolumeInfused(0);
    }
  };

  const nextStep = () => {
    if (step === 1) {
      setTimeout(() => {
        setStep(2);
      }, 3000);
    } else if (step === 2 && inserted && closed) {
      setStep(4);
      setTimeout(() => {
        setStep(5);
      }, 3000);
    }
  };

  // Simular infusión
  useEffect(() => {
    let interval;
    if (step === 3 && rate > 0) {
      // Infusión activa
      interval = setInterval(() => {
        setVolumeInfused((prev) => {
          const newVolume = prev + rate / 3600; // mL por segundo
          if (newVolume >= volumeToInfuse) {
            setStep(5); // Terminado
            setAlarms((prev) => [...prev, "Infusión completada"]);
            clearInterval(interval);
            return volumeToInfuse;
          }
          return newVolume;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, rate, volumeToInfuse]);

  // Simular batería
  useEffect(() => {
    let batteryInterval;
    if (isOn && !isCharging) {
      batteryInterval = setInterval(() => {
        setBatteryLevel((prev) => {
          if (prev <= 5) {
            setAlarms((prev) => [...prev, "Batería baja"]);
            return 5;
          }
          return prev - 0.1;
        });
      }, 60000); // Disminuye cada minuto
    }
    return () => clearInterval(batteryInterval);
  }, [isOn, isCharging]);

  const startInfusion = () => {
    if (inserted && closed && rate > 0) {
      setStep(3);
    } else {
      setAlarms((prev) => [...prev, "Configure la tasa primero"]);
    }
  };

  const stopInfusion = () => {
    if (step === 3) {
      setStep(5);
      setAlarms((prev) => [...prev, "Infusión detenida manualmente"]);
    }
  };

  const setInfusionRate = (newRate) => {
    if (newRate >= 0 && newRate <= 999.9) {
      setRate(newRate);
    }
  };

  const clearAlarm = () => {
    setAlarms([]);
  };

  useEffect(() => {
    if (inserted && closed && step === 1) {
      setStep(4);
      setTimeout(() => {
        setStep(5);
      }, 3000);
    }
  }, [inserted, closed, step]);

  return (
    <DeviceContext.Provider
      value={{
        isOn,
        loading,
        step,
        setStep,
        inserted,
        setInserted,
        closed,
        setClosed,
        rate,
        volumeInfused,
        volumeToInfuse,
        batteryLevel,
        isCharging,
        alarms,
        togglePower,
        nextStep,
        startInfusion,
        stopInfusion,
        setInfusionRate,
        setVolumeToInfuse,
        clearAlarm,
        setIsCharging,
      }}
    >
      {children}
    </DeviceContext.Provider>
  );
};
