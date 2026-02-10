import { createContext, useContext, useReducer, useCallback } from 'react';
import { softkeysReducer } from '@/reducer/softkeys.reducer';   
import { softkeysInitialState } from '@/initialStates/softkeys.initialState'; 
import * as actions from '@/actions/softkeys.actions';

const SoftkeysContext = createContext();

export const useSoftkeys = () => {
  const context = useContext(SoftkeysContext);
  if (!context) {
    console.warn('useSoftkeys debe usarse dentro de SoftkeysProvider');
    return {
      state: softkeysInitialState,
      actions: {},
      dispatch: () => {}
    };
  }
  return context;
};

export const SoftkeysProvider = ({ children }) => {
  const [state, dispatch] = useReducer(softkeysReducer, softkeysInitialState);

  // Action wrappers
  const softkeyActions = {
    selectLineA: useCallback(() => dispatch(actions.selectLineA()), []),
    selectLineB: useCallback(() => dispatch(actions.selectLineB()), []),
    confirmYes: useCallback(() => dispatch(actions.confirmYes()), []),
    confirmNo: useCallback(() => dispatch(actions.confirmNo()), []),
    navigateBack: useCallback(() => dispatch(actions.navigateBack()), []),
    openTherapy: useCallback(() => dispatch(actions.openTherapy()), []),
    openOptions: useCallback(() => dispatch(actions.openOptions()), []),
    clearProgram: useCallback(() => dispatch(actions.clearProgram()), []),
    pageUp: useCallback(() => dispatch(actions.pageUp()), []),
    pageDown: useCallback(() => dispatch(actions.pageDown()), []),
    showMainDelivery: useCallback(() => dispatch(actions.showMainDelivery()), []),
    showProgramming: useCallback(() => dispatch(actions.showProgramming()), [])
  };

  const value = {
    state,
    dispatch,
    actions: softkeyActions
  };

  return (
    <SoftkeysContext.Provider value={value}>
      {children}
    </SoftkeysContext.Provider>
  );
};