import { produce } from 'immer';
import ACTIONS from '../actions/actionTypes';
import normalizeData from './normalizer';
import type { GardenState, Plant } from '../../types/models';

const initialState: GardenState = {};

interface GardenAction {
  type: string;
  data?: unknown;
}

interface AddPlantingData {
  id: string | number;
  date_planted: string;
  description: string;
  plant: Plant;
  location_id: string | number;
}

interface RemovePlantingData {
  id: string | number;
  locationId: string | number;
}

function setGarden(action: GardenAction): GardenState {
  const normalizedData = normalizeData({
    areas: (action.data as unknown[]) || [],
  }).entities;
  return {
    areas: normalizedData.areas,
    locations: normalizedData.locations,
    plantings: normalizedData.planting,
  };
}

function updatePlantings(state: GardenState, action: GardenAction): GardenState {
  const { id, date_planted, description, plant, location_id } =
    action.data as AddPlantingData;

  return produce(state, (draftState) => {
    const locKey = String(location_id);
    if (draftState.locations?.[locKey]) {
      draftState.locations[locKey].plantings.push(id);
    }
    if (draftState.plantings) {
      draftState.plantings[String(id)] = { id, date_planted, description, plant };
    }
  });
}

function removePlanting(state: GardenState, action: GardenAction): GardenState {
  const { id, locationId } = action.data as RemovePlantingData;
  return produce(state, (draftState) => {
    const locKey = String(locationId);
    const loc = draftState.locations?.[locKey];
    if (loc) {
      const plantingIdx = loc.plantings.indexOf(id);
      if (plantingIdx !== -1) {
        loc.plantings.splice(plantingIdx, 1);
      }
    }
    if (draftState.plantings) {
      delete draftState.plantings[String(id)];
    }
  });
}

export default function gardenReducer(
  state: GardenState = initialState,
  action: GardenAction
): GardenState {
  switch (action.type) {
    case ACTIONS.GET_AREAS_SUCCESS:
      return setGarden(action);
    case ACTIONS.ADD_PLANTING_SUCCESS:
      return updatePlantings(state, action);
    case ACTIONS.REMOVE_PLANTING:
      return removePlanting(state, action);
    default:
      return state;
  }
}
