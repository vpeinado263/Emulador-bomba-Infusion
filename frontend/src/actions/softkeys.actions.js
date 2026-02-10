export const SOFTKEYS_TYPES = {
    SELECT_LINE_A: 'SELECT_LINE_A',
    SELECT_LINE_B: 'SELECT_LINE_B',
    CONFIRM_YES: 'CONFIRM_YES',
    CONFIRM_NO: 'CONFIRM_NO',
    NAVIGATE_BACK: 'NAVIGATE_BACK',
    OPEN_THERAPY: 'OPEN_THERAPY',
    OPEN_OPTIONS: 'OPEN_OPTIONS',
    CLEAR_PROGRAM: 'CLEAR_PROGRAM',
    PAGE_UP: 'PAGE_UP',
    PAGE_DOWN: 'PAGE_DOWN',
    NAVIGATE_CHOOSE: 'NAVIGATE_CHOOSE',
    NAVIGATE_ENTER: 'NAVIGATE_ENTER',
    SHOW_MAIN_DELIVERY: 'SHOW_MAIN_DELIVERY',
    SHOW_PROGRAMMING: 'SHOW_PROGRAMMING'
  };
  
  // Action creators
  export const selectLineA = () => ({
    type: SOFTKEYS_TYPES.SELECT_LINE_A
  });
  
  export const selectLineB = () => ({
    type: SOFTKEYS_TYPES.SELECT_LINE_B
  });
  
  export const confirmYes = () => ({
    type: SOFTKEYS_TYPES.CONFIRM_YES
  });
  
  export const confirmNo = () => ({
    type: SOFTKEYS_TYPES.CONFIRM_NO
  });
  
  export const navigateBack = () => ({
    type: SOFTKEYS_TYPES.NAVIGATE_BACK
  });
  
  export const openTherapy = () => ({
    type: SOFTKEYS_TYPES.OPEN_THERAPY
  });
  
  export const openOptions = () => ({
    type: SOFTKEYS_TYPES.OPEN_OPTIONS
  });
  
  export const clearProgram = () => ({
    type: SOFTKEYS_TYPES.CLEAR_PROGRAM
  });
  
  export const pageUp = () => ({
    type: SOFTKEYS_TYPES.PAGE_UP
  });
  
  export const pageDown = () => ({
    type: SOFTKEYS_TYPES.PAGE_DOWN
  });
  
  export const showMainDelivery = () => ({
    type: SOFTKEYS_TYPES.SHOW_MAIN_DELIVERY
  });
  
  export const showProgramming = () => ({
    type: SOFTKEYS_TYPES.SHOW_PROGRAMMING
  });