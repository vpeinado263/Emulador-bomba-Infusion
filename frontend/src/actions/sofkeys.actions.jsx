export const SOFTKEYS_TYPES = {
    // Selección de línea
    SELECT_LINE_A: 'SELECT_LINE_A',
    SELECT_LINE_B: 'SELECT_LINE_B',
    
    // Confirmación
    CONFIRM_YES: 'CONFIRM_YES',
    CONFIRM_NO: 'CONFIRM_NO',
    
    // Navegación
    NAVIGATE_BACK: 'NAVIGATE_BACK',
    NAVIGATE_CHOOSE: 'NAVIGATE_CHOOSE',
    NAVIGATE_ENTER: 'NAVIGATE_ENTER',
    
    // Programación
    OPEN_THERAPY: 'OPEN_THERAPY',
    OPEN_OPTIONS: 'OPEN_OPTIONS',
    OPEN_VOLUME_INF: 'OPEN_VOLUME_INF',
    
    // Modos
    CHANGE_MODE: 'CHANGE_MODE',
    TOGGLE_STANDBY: 'TOGGLE_STANDBY',
    
    // Operaciones
    CLEAR_PROGRAM: 'CLEAR_PROGRAM',
    START_BACK_PRIME: 'START_BACK_PRIME',
    STOP_ALL: 'STOP_ALL',
    START_ALL: 'START_ALL',
    
    // Navegación en listas
    PAGE_UP: 'PAGE_UP',
    PAGE_DOWN: 'PAGE_DOWN',
    
    // Configuración
    INCREASE_SETTING: 'INCREASE_SETTING',
    DECREASE_SETTING: 'DECREASE_SETTING',
    
    // Pantallas específicas
    SHOW_PROGRAMMING: 'SHOW_PROGRAMMING',
    SHOW_MAIN_DELIVERY: 'SHOW_MAIN_DELIVERY',
    SHOW_DRUG_LIST: 'SHOW_DRUG_LIST',
    SHOW_CONCENTRATION: 'SHOW_CONCENTRATION'
  };
  
  // Action creators
  export const selectLineA = () => ({
    type: SOFTKEYS_TYPES.SELECT_LINE_A,
    payload: { line: 'A' }
  });
  
  export const selectLineB = () => ({
    type: SOFTKEYS_TYPES.SELECT_LINE_B,
    payload: { line: 'B' }
  });
  
  export const confirmYes = () => ({
    type: SOFTKEYS_TYPES.CONFIRM_YES,
    payload: { confirmed: true }
  });
  
  export const confirmNo = () => ({
    type: SOFTKEYS_TYPES.CONFIRM_NO,
    payload: { confirmed: false }
  });
  
  export const navigateBack = () => ({
    type: SOFTKEYS_TYPES.NAVIGATE_BACK
  });
  
  export const openTherapy = () => ({
    type: SOFTKEYS_TYPES.OPEN_THERAPY
  });
  