import { useDevice } from "@/contexts/DeviceContext";
import { useState } from "react";

const Select = () => {
  const { 
    isOn, 
    loading, 
    shuttingDown,
    settings,
    updateSettings,
    lineA,
    setLineA,
    lineB,
    setLineB,
    selectedDrug,
    setSelectedDrug,
    drugLibrary
  } = useDevice();
  
  const [selectionMode, setSelectionMode] = useState('field'); // field, drug, units, option
  const [currentFieldIndex, setCurrentFieldIndex] = useState(0);
  const [currentDrugIndex, setCurrentDrugIndex] = useState(0);

  // Campos navegables según el manual
  const fields = [
    { id: 'rate', label: 'Tasa', value: lineA.rate, unit: 'mL/h', type: 'number' },
    { id: 'vtbi', label: 'VTBI', value: lineA.vtbi, unit: 'mL', type: 'number' },
    { id: 'drug', label: 'Fármaco', value: selectedDrug?.name || 'No seleccionado', type: 'text' },
    { id: 'units', label: 'Unidades', value: settings.units, type: 'text' },
    { id: 'volumeInfusedA', label: 'Vol. Infundido A', value: lineA.volumeInfused.toFixed(1), unit: 'mL', type: 'number' },
    { id: 'volumeInfusedB', label: 'Vol. Infundido B', value: lineB.volumeInfused.toFixed(1), unit: 'mL', type: 'number' },
    { id: 'brightness', label: 'Brillo', value: settings.screenBrightness, unit: '%', type: 'number' },
    { id: 'contrast', label: 'Contraste', value: settings.contrast, unit: '%', type: 'number' }
  ];

  const handleSelectUp = () => {
    if (!isOn || loading || shuttingDown) {
      return;
    }

    switch(selectionMode) {
      case 'field':
        // Navegar al campo anterior (circular)
        setCurrentFieldIndex(prev => 
          prev === 0 ? fields.length - 1 : prev - 1
        );
        break;
        
      case 'drug':
        // Navegar al fármaco anterior
        if (drugLibrary && drugLibrary.length > 0) {
          const newIndex = currentDrugIndex === 0 
            ? drugLibrary.length - 1 
            : currentDrugIndex - 1;
          setCurrentDrugIndex(newIndex);
          setSelectedDrug(drugLibrary[newIndex]);
        }
        break;
        
      case 'units':
        // Cambiar unidades (anterior)
        const unitOptions = ['mL', 'mg/min', 'mcg/kg/min', 'mg/hr'];
        const currentUnitIndex = unitOptions.indexOf(settings.units);
        const prevUnit = currentUnitIndex === 0 
          ? unitOptions[unitOptions.length - 1] 
          : unitOptions[currentUnitIndex - 1];
        updateSettings({ units: prevUnit });
        break;
        
      case 'value':
        // Aumentar valor del campo actual
        const currentField = fields[currentFieldIndex];
        if (currentField.type === 'number') {
          switch(currentField.id) {
            case 'rate':
              setLineA(prev => ({ 
                ...prev, 
                rate: Math.min(prev.rate + 1, 999.9) 
              }));
              break;
            case 'vtbi':
              setLineA(prev => ({ 
                ...prev, 
                vtbi: Math.min(prev.vtbi + 10, 9999) 
              }));
              break;
            case 'brightness':
              updateSettings({ 
                screenBrightness: Math.min(settings.screenBrightness + 5, 100) 
              });
              break;
            case 'contrast':
              updateSettings({ 
                contrast: Math.min(settings.contrast + 5, 100) 
              });
              break;
          }
        }
        break;
    }
  };

  const handleSelectDown = () => {
    if (!isOn || loading || shuttingDown) {
      return;
    }

    switch(selectionMode) {
      case 'field':
        // Navegar al siguiente campo (circular)
        setCurrentFieldIndex(prev => 
          (prev + 1) % fields.length
        );
        break;
        
      case 'drug':
        // Navegar al siguiente fármaco
        if (drugLibrary && drugLibrary.length > 0) {
          const newIndex = (currentDrugIndex + 1) % drugLibrary.length;
          setCurrentDrugIndex(newIndex);
          setSelectedDrug(drugLibrary[newIndex]);
        }
        break;
        
      case 'units':
        // Cambiar unidades (siguiente)
        const unitOptions = ['mL', 'mg/min', 'mcg/kg/min', 'mg/hr'];
        const currentUnitIndex = unitOptions.indexOf(settings.units);
        const nextUnit = unitOptions[(currentUnitIndex + 1) % unitOptions.length];
        updateSettings({ units: nextUnit });
        break;
        
      case 'value':
        // Disminuir valor del campo actual
        const currentField = fields[currentFieldIndex];
        if (currentField.type === 'number') {
          switch(currentField.id) {
            case 'rate':
              setLineA(prev => ({ 
                ...prev, 
                rate: Math.max(prev.rate - 1, 0.1) 
              }));
              break;
            case 'vtbi':
              setLineA(prev => ({ 
                ...prev, 
                vtbi: Math.max(prev.vtbi - 10, 1) 
              }));
              break;
            case 'brightness':
              updateSettings({ 
                screenBrightness: Math.max(settings.screenBrightness - 5, 0) 
              });
              break;
            case 'contrast':
              updateSettings({ 
                contrast: Math.max(settings.contrast - 5, 0) 
              });
              break;
          }
        }
        break;
    }
  };

  const handleSelectCenter = () => {
    if (!isOn || loading || shuttingDown) {
      return;
    }

    // Botón central (SELECT) - Cambia modo
    const modes = ['field', 'value', 'drug', 'units'];
    const currentModeIndex = modes.indexOf(selectionMode);
    const nextMode = modes[(currentModeIndex + 1) % modes.length];
    setSelectionMode(nextMode);
    
    // NOTA del manual: Limpiar selecciones previas si se cambia a terapia
    if (nextMode === 'drug') {
      setSelectedDrug(null);
      setCurrentDrugIndex(0);
    }
  };

  const isButtonActive = () => {
    if (!isOn || loading || shuttingDown) return false;
    return true;
  };

  const getTooltip = () => {
    if (!isOn) return "Dispositivo apagado";
    if (loading) return "Auto-pruebas en progreso";
    if (shuttingDown) return "Dispositivo apagándose";
    
    const currentField = fields[currentFieldIndex];
    
    switch(selectionMode) {
      case 'field':
        return `▲/▼: Navegar campos | Centro: Cambiar modo\nActual: ${currentField.label}`;
      case 'value':
        return `▲: Aumentar | ▼: Disminuir | Centro: Cambiar modo\nEditando: ${currentField.label}`;
      case 'drug':
        return `▲/▼: Navegar fármacos | Centro: Cambiar modo\nFármaco: ${selectedDrug?.name || 'No seleccionado'}`;
      case 'units':
        return `▲/▼: Cambiar unidades | Centro: Cambiar modo\nUnidades: ${settings.units}`;
      default:
        return "Seleccionar/mover cursor entre campos";
    }
  };

  return (
    <div className="relative">
      {/* Botón SELECT vertical */}
      <div 
        className="flex flex-col justify-between items-center bg-white hover:bg-gray-300 rounded-full text-blue-950 font-bold h-40 w-12 transition-colors duration-200"
        title={getTooltip()}
      >
        {/* Flecha ARRIBA */}
        <button
          onClick={handleSelectUp}
          disabled={!isButtonActive()}
          className="w-full h-1/3 flex items-center justify-center hover:bg-gray-200 rounded-t-full disabled:opacity-30 disabled:cursor-not-allowed"
          title="Arriba: Anterior/Aumentar"
        >
          <div className="text-xl">▲</div>
        </button>
        
        {/* Centro (texto SELECT) */}
        <button
          onClick={handleSelectCenter}
          disabled={!isButtonActive()}
          className="w-full h-1/3 flex items-center justify-center hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed"
          title="Centro: Cambiar modo de selección"
        >
          <span className="text-xs font-bold whitespace-nowrap">
            SELECT
          </span>
        </button>
        
        {/* Flecha ABAJO */}
        <button
          onClick={handleSelectDown}
          disabled={!isButtonActive()}
          className="w-full h-1/3 flex items-center justify-center hover:bg-gray-200 rounded-b-full disabled:opacity-30 disabled:cursor-not-allowed"
          title="Abajo: Siguiente/Disminuir"
        >
          <div className="text-xl">▼</div>
        </button>
      </div>
    </div>
  );
};

export default Select;