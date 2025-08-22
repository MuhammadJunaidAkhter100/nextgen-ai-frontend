/* eslint-disable default-param-last */
import {
  SET_REACT_FLOW_INSTANCE,
  UPDATE_REACT_FLOW_INSTANCE,
  RESET_REACT_FLOW_INSTANCE
} from '../constants/flowConstants';

const initialState = {
  instance: null,
};

const reactFlowReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_REACT_FLOW_INSTANCE:
      return {
        ...state,
        instance: action.payload,
      };
    case UPDATE_REACT_FLOW_INSTANCE:
      return {
        ...state,
        instance: { ...state.instance, ...action.payload },
      };
    case RESET_REACT_FLOW_INSTANCE:
      return {
        ...state,
        instance: null,
      };
    default:
      return state;
  }
};

export default reactFlowReducer;
