import { useDevice } from "@/contexts/DeviceContext";
import { useSelection } from "@/contexts/SelectionContext"; // Crear este contexto
import ButtonNumeric from "@/components/atoms/Botones Individuales/ButtonNumeric";
import { useState } from "react";

const NumericKeys = () => {
  const { isOn, loading, shuttingDown } = useDevice();
  const { selectedField, inputBuffer, setInputBuffer, applyInput } = useSelection();
  
  const [decimalEntered, setDecimalEntered] = useState(false);

  const isButtonActive = () => isOn && !loading && !shuttingDown;

  const handleKeyPress = (key) => {
    if (!isButtonActive()) return;

    switch(key) {
      case "CLEAR":
        handleClear();
        break;
      case ".":
        handleDecimal();
        break;
      default: // Números 0-9
        handleNumber(key);
        break;
    }
  };

  const handleNumber = (number) => {
    // Obtener configuración del campo actual
    const fieldConfig = getCurrentFieldConfig();
    
    if (!fieldConfig) return;
    
    let newBuffer = inputBuffer + number;
    
    // Validar límites
    if (fieldConfig.maxDigits && newBuffer.length > fieldConfig.maxDigits) {
      return;
    }
    
    // Validar decimales
    if (decimalEntered) {
      const decimalPart = newBuffer.split('.')[1] || '';
      if (decimalPart.length > fieldConfig.decimalPlaces) {
        return;
      }
    }
    
    setInputBuffer(newBuffer);
    
    // Auto-aplicar si es entrada simple
    if (newBuffer.length === 1 && !decimalEntered) {
      setTimeout(() => applyInput(newBuffer), 100);
    }
  };

  const handleDecimal = () => {
    if (!decimalEntered && inputBuffer.length > 0) {
      setInputBuffer(prev => prev + ".");
      setDecimalEntered(true);
    }
  };

  const handleClear = () => {
    if (inputBuffer.length > 0) {
      setInputBuffer("");
      setDecimalEntered(false);
    } else {
      // CLEAR del campo completo
      applyInput("0");
    }
  };

  const getCurrentFieldConfig = () => {
    // Configuración según tipo de campo
    const configs = {
      'rate': { maxDigits: 3, decimalPlaces: 1, min: 0.1, max: 999.9 },
      'vtbi': { maxDigits: 4, decimalPlaces: 0, min: 1, max: 9999 },
      'volumeInfused': { maxDigits: 4, decimalPlaces: 1, min: 0, max: 9999 }
    };
    
    return configs[selectedField.type] || configs.rate;
  };

  const keys = [
    { label: "1", size: "normal" },
    { label: "2", size: "normal" },
    { label: "3", size: "normal" },
    { label: "4", size: "normal" },
    { label: "5", size: "normal" },
    { label: "6", size: "normal" },
    { label: "7", size: "normal" },
    { label: "8", size: "normal" },
    { label: "9", size: "normal" },
    { label: "CLEAR", size: "normal", special: true },
    { label: "0", size: "normal" }, 
    { label: ".", size: "normal", special: true }
  ];

  return (
    <div className="space-y-4">
      {/* Teclado */}
      <div className="grid grid-cols-3 gap-3">
        {keys.map((key) => (
          <div 
            key={key.label} 
            className={key.label === "0" ? "col-span-1" : ""}
          >
            <ButtonNumeric
              label={key.label}
              onClick={() => handleKeyPress(key.label)}
              disabled={!isButtonActive()}
              size={key.size}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NumericKeys;