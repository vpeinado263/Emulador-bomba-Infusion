export const softkeysInitialState = {
    // Estado de la pantalla actual
    currentScreen: 'main_delivery', // main_delivery, programming, therapy, options, etc.
    previousScreen: null,
    
    // Softkeys activas para la pantalla actual
    activeSoftkeys: [
      { id: 'softkey_1', label: 'A', action: 'SELECT_LINE_A', visible: true },
      { id: 'softkey_2', label: 'B', action: 'SELECT_LINE_B', visible: true },
      { id: 'softkey_3', label: 'Opciones/Vol Inf', action: 'OPEN_OPTIONS', visible: true },
      { id: 'softkey_4', label: 'Terapia', action: 'OPEN_THERAPY', visible: true }
    ],
    
    // Datos de contexto para la pantalla
    screenData: {
      selectedLine: 'A',
      programMode: 'simple', // simple, piggyback, concurrent, therapy
      hasActiveInfusion: false,
      showConfirmation: false,
      confirmationMessage: ''
    },
    
    // Navegación en listas
    listNavigation: {
      currentPage: 1,
      totalPages: 1,
      itemsPerPage: 6,
      selectedIndex: 0
    },
    
    // Historial de acciones
    actionHistory: []
  };