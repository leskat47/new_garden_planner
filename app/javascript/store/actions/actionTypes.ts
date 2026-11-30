const actions = {
  GET_AREAS_SUCCESS: 'GET_AREAS_SUCCESS',
  START_LOAD: 'START_LOAD',
  GET_PLANTS_SUCCESS: 'GET_PLANTS_SUCCESS',
  ADD_PLANTING_SUCCESS: 'ADD_PLANTING_SUCCESS',
  REMOVE_PLANTING: 'REMOVE_PLANTING',
} as const;

export type ActionType = (typeof actions)[keyof typeof actions];

export default actions;
