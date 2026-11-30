import ACTIONS from '../actions/actionTypes';
import type { Plant, PlantsState } from '../../types/models';

const initialState: PlantsState = {};

interface PlantsAction {
  type: string;
  data?: Plant[];
}

function setPlants(state: PlantsState, action: PlantsAction): PlantsState {
  if (action.data) {
    const plants = action.data.map((plant) => ({
      key: plant.id,
      ...plant,
    }));
    return { plantList: plants };
  }
  return state;
}

export default function plantsReducer(
  state: PlantsState = initialState,
  action: PlantsAction
): PlantsState {
  switch (action.type) {
    case ACTIONS.GET_PLANTS_SUCCESS:
      return setPlants(state, action);
    default:
      return state;
  }
}
