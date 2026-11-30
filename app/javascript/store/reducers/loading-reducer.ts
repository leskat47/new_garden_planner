import ACTIONS from '../actions/actionTypes';
import type { LoadingState } from '../../types/models';

const initialState: LoadingState = { loading: false };

interface LoadingAction {
  type: string;
}

export default function loadingReducer(
  state: LoadingState = initialState,
  action: LoadingAction
): LoadingState {
  const endStates: string[] = [
    ACTIONS.GET_AREAS_SUCCESS,
    ACTIONS.GET_PLANTS_SUCCESS,
    ACTIONS.ADD_PLANTING_SUCCESS,
  ];

  if (action.type === ACTIONS.START_LOAD) {
    return { ...state, loading: true };
  } else if (endStates.includes(action.type)) {
    return { ...state, loading: false };
  }
  return state;
}
