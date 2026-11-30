import ACTIONS from '../actions/actionTypes';
import normalizeData from './normalizer';
import type { Planting } from '../../types/models';

interface PlantingsState {
  plantingsById?: Record<string, Planting>;
}

interface PlantingsAction {
  type: string;
  data?: unknown[];
}

const initialState: PlantingsState = {};

function setPlantings(action: PlantingsAction): PlantingsState {
  const plantings = normalizeData({ areas: action.data || [] }).entities.plantings;
  return { plantingsById: plantings };
}

export default function plantingsReducer(
  state: PlantingsState = initialState,
  action: PlantingsAction
): PlantingsState {
  switch (action.type) {
    case ACTIONS.GET_AREAS_SUCCESS:
      return setPlantings(action);
    default:
      return state;
  }
}
