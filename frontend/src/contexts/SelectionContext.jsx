import { createContext, useContext, useState } from "react";

const SelectionContext = createContext();

export const useSelection = () => useContext(SelectionContext);

export const SelectionProvider = ({ children }) => {
  const [selectedField, setSelectedField] = useState({
    type: "rate", // rate, vtbi, volumeInfused
    line: "A", // A, B
    label: "Tasa Línea A"
  });
  
  const [inputBuffer, setInputBuffer] = useState("");

  // Campos navegables
  const fields = [
    { type: "rate", line: "A", label: "Tasa Línea A" },
    { type: "vtbi", line: "A", label: "VTBI Línea A" },
    { type: "volumeInfused", line: "A", label: "Vol. Infundido A" },
    { type: "rate", line: "B", label: "Tasa Línea B" },
    { type: "vtbi", line: "B", label: "VTBI Línea B" },
    { type: "volumeInfused", line: "B", label: "Vol. Infundido B" }
  ];

  const selectNextField = () => {
    const currentIndex = fields.findIndex(
      f => f.type === selectedField.type && f.line === selectedField.line
    );
    const nextIndex = (currentIndex + 1) % fields.length;
    setSelectedField(fields[nextIndex]);
    setInputBuffer("");
  };

  const selectPrevField = () => {
    const currentIndex = fields.findIndex(
      f => f.type === selectedField.type && f.line === selectedField.line
    );
    const prevIndex = currentIndex === 0 ? fields.length - 1 : currentIndex - 1;
    setSelectedField(fields[prevIndex]);
    setInputBuffer("");
  };

  const applyInput = (value, deviceContext) => {
    if (!value || value === "0") return;
    
    const numValue = parseFloat(value);
    
    if (selectedField.line === "A") {
      switch(selectedField.type) {
        case "rate":
          deviceContext.setLineA(prev => ({ ...prev, rate: numValue }));
          break;
        case "vtbi":
          deviceContext.setLineA(prev => ({ ...prev, vtbi: numValue }));
          break;
        case "volumeInfused":
          deviceContext.setLineA(prev => ({ ...prev, volumeInfused: numValue }));
          break;
      }
    } else {
      switch(selectedField.type) {
        case "rate":
          deviceContext.setLineB(prev => ({ ...prev, rate: numValue }));
          break;
        case "vtbi":
          deviceContext.setLineB(prev => ({ ...prev, vtbi: numValue }));
          break;
        case "volumeInfused":
          deviceContext.setLineB(prev => ({ ...prev, volumeInfused: numValue }));
          break;
      }
    }
    
    setInputBuffer("");
  };

  return (
    <SelectionContext.Provider
      value={{
        selectedField,
        setSelectedField,
        inputBuffer,
        setInputBuffer,
        fields,
        selectNextField,
        selectPrevField,
        applyInput
      }}
    >
      {children}
    </SelectionContext.Provider>
  );
};