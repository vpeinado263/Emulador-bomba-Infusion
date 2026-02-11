import { SOFTKEYS_TYPES } from "@/actions/softkeys.actions";

export const softkeysReducer = (state, action) => {
  console.log("Softkeys Reducer:", action.type, action.payload);

  switch (action.type) {
    // ========== SELECCIÓN DE LÍNEA ==========
    case SOFTKEYS_TYPES.SELECT_LINE_A:
      return {
        ...state,
        screenData: {
          ...state.screenData,
          selectedLine: "A",
        },
        activeSoftkeys: getSoftkeysForScreen("line_selected", "A"),
      };

    case SOFTKEYS_TYPES.SELECT_LINE_B:
      return {
        ...state,
        screenData: {
          ...state.screenData,
          selectedLine: "B",
        },
        activeSoftkeys: getSoftkeysForScreen("line_selected", "B"),
      };

    // ========== CONFIRMACIÓN ==========
    case SOFTKEYS_TYPES.CONFIRM_YES:
      return {
        ...state,
        previousScreen: state.currentScreen,
        currentScreen: state.screenData.confirmationTarget || "main_delivery",
        screenData: {
          ...state.screenData,
          showConfirmation: false,
          confirmationMessage: "",
        },
      };

    case SOFTKEYS_TYPES.CONFIRM_NO:
      return {
        ...state,
        screenData: {
          ...state.screenData,
          showConfirmation: false,
          confirmationMessage: "",
        },
      };

    // ========== NAVEGACIÓN ==========
    case SOFTKEYS_TYPES.NAVIGATE_BACK:
      return {
        ...state,
        currentScreen: state.previousScreen || "main_delivery",
        previousScreen: state.currentScreen,
        activeSoftkeys: getSoftkeysForScreen(
          state.previousScreen || "main_delivery",
        ),
      };

    case SOFTKEYS_TYPES.OPEN_THERAPY:
      return {
        ...state,
        previousScreen: state.currentScreen,
        currentScreen: "therapy_selection",
        activeSoftkeys: getSoftkeysForScreen("therapy_selection"),
      };

    case SOFTKEYS_TYPES.OPEN_OPTIONS:
      return {
        ...state,
        previousScreen: state.currentScreen,
        currentScreen: "options_menu",
        activeSoftkeys: getSoftkeysForScreen("options_menu"),
      };

    // ========== PROGRAMACIÓN ==========
    case SOFTKEYS_TYPES.CLEAR_PROGRAM:
      return {
        ...state,
        screenData: {
          ...state.screenData,
          showConfirmation: true,
          confirmationMessage: "¿Borrar TODAS las configuraciones?",
          confirmationTarget: "main_delivery",
        },
        activeSoftkeys: getSoftkeysForScreen("confirmation"),
      };

    // ========== NAVEGACIÓN EN LISTAS ==========
    case SOFTKEYS_TYPES.PAGE_UP:
      return {
        ...state,
        listNavigation: {
          ...state.listNavigation,
          currentPage: Math.max(1, state.listNavigation.currentPage - 1),
        },
      };

    case SOFTKEYS_TYPES.PAGE_DOWN:
      return {
        ...state,
        listNavigation: {
          ...state.listNavigation,
          currentPage: Math.min(
            state.listNavigation.totalPages,
            state.listNavigation.currentPage + 1,
          ),
        },
      };

    // ========== CONFIGURACIÓN ==========
    case SOFTKEYS_TYPES.INCREASE_SETTING:
    case SOFTKEYS_TYPES.DECREASE_SETTING:
      // Estos se manejarían con acción específica
      return state;

    // ========== PANTALLAS ==========
    case SOFTKEYS_TYPES.SHOW_MAIN_DELIVERY:
      return {
        ...state,
        previousScreen: state.currentScreen,
        currentScreen: "main_delivery",
        activeSoftkeys: getSoftkeysForScreen("main_delivery"),
      };

    case SOFTKEYS_TYPES.SHOW_PROGRAMMING:
      return {
        ...state,
        previousScreen: state.currentScreen,
        currentScreen: "programming",
        activeSoftkeys: getSoftkeysForScreen("programming"),
      };

    default:
      return state;
  }
};

// Helper para obtener softkeys según pantalla
const getSoftkeysForScreen = (screen, line = null) => {
  const softkeys = {
    main_delivery: [
      {
        id: "sk1",
        label: "A",
        action: SOFTKEYS_TYPES.SELECT_LINE_A,
        visible: true,
      },
      {
        id: "sk2",
        label: "B",
        action: SOFTKEYS_TYPES.SELECT_LINE_B,
        visible: true,
      },
      {
        id: "sk3",
        label: "Opciones/Vol Inf",
        action: SOFTKEYS_TYPES.OPEN_OPTIONS,
        visible: true,
      },
      {
        id: "sk4",
        label: "Terapia",
        action: SOFTKEYS_TYPES.OPEN_THERAPY,
        visible: true,
      },
    ],

    line_selected: [
      {
        id: "sk1",
        label: "Terapia",
        action: SOFTKEYS_TYPES.OPEN_THERAPY,
        visible: true,
      },
      {
        id: "sk2",
        label: "Opciones",
        action: SOFTKEYS_TYPES.OPEN_OPTIONS,
        visible: true,
      },
      {
        id: "sk3",
        label: "Borrar Prog",
        action: SOFTKEYS_TYPES.CLEAR_PROGRAM,
        visible: true,
      },
      {
        id: "sk4",
        label: "Atrás",
        action: SOFTKEYS_TYPES.NAVIGATE_BACK,
        visible: true,
      },
    ],

    therapy_selection: [
      {
        id: "sk1",
        label: "Pág. Arriba",
        action: SOFTKEYS_TYPES.PAGE_UP,
        visible: true,
      },
      {
        id: "sk2",
        label: "Pág. Abajo",
        action: SOFTKEYS_TYPES.PAGE_DOWN,
        visible: true,
      },
      {
        id: "sk3",
        label: "Elegir",
        action: SOFTKEYS_TYPES.NAVIGATE_CHOOSE,
        visible: true,
      },
      {
        id: "sk4",
        label: "Atrás",
        action: SOFTKEYS_TYPES.NAVIGATE_BACK,
        visible: true,
      },
    ],

    confirmation: [
      {
        id: "sk1",
        label: "Sí",
        action: SOFTKEYS_TYPES.CONFIRM_YES,
        visible: true,
      },
      {
        id: "sk2",
        label: "No",
        action: SOFTKEYS_TYPES.CONFIRM_NO,
        visible: true,
      },
      { id: "sk3", label: "", action: null, visible: false },
      { id: "sk4", label: "", action: null, visible: false },
    ],

    programming: [
      {
        id: "sk1",
        label: "Ingresar",
        action: SOFTKEYS_TYPES.NAVIGATE_ENTER,
        visible: true,
      },
      {
        id: "sk2",
        label: "Cancelar",
        action: SOFTKEYS_TYPES.NAVIGATE_BACK,
        visible: true,
      },
      {
        id: "sk3",
        label: "Opciones",
        action: SOFTKEYS_TYPES.OPEN_OPTIONS,
        visible: true,
      },
      {
        id: "sk4",
        label: "Atrás",
        action: SOFTKEYS_TYPES.NAVIGATE_BACK,
        visible: true,
      },
    ],

    options_menu: [
      {
        id: "sk1",
        label: "Vol Inf",
        action: SOFTKEYS_TYPES.OPEN_VOLUME_INF,
        visible: true,
      },
      { id: "sk2", label: "Config", action: null, visible: true },
      {
        id: "sk3",
        label: "Elegir",
        action: SOFTKEYS_TYPES.NAVIGATE_CHOOSE,
        visible: true,
      },
      {
        id: "sk4",
        label: "Atrás",
        action: SOFTKEYS_TYPES.NAVIGATE_BACK,
        visible: true,
      },
    ],
  };

  return softkeys[screen] || softkeys.main_delivery;
};
