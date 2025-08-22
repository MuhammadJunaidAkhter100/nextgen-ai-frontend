// actions.js
import { SET_REACT_FLOW_INSTANCE, UPDATE_REACT_FLOW_INSTANCE, RESET_REACT_FLOW_INSTANCE } from '../constants/flowConstants';

export const setReactFlowInstance = (instance) => ({
  type: SET_REACT_FLOW_INSTANCE,
  payload: instance,
});

export const updateReactFlowInstance = (instance) => ({
  type: UPDATE_REACT_FLOW_INSTANCE,
  payload: instance,
});

export const resetReactFlowInstance = () => ({
  type: RESET_REACT_FLOW_INSTANCE,
});
