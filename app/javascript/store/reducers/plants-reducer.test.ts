import reducer from './plants-reducer';
import ACTIONS from '../actions/actionTypes';
import type { Plant, PlantsState } from '../../types/models';

describe('plants reducer', () => {
  let initialState: PlantsState = {};

  it('should return the initial state', () => {
    expect(reducer(undefined, { type: '' })).toEqual(initialState);
  });

  it('should set the value of plants on success', () => {
    expect(
      reducer(initialState, {
        type: ACTIONS.GET_PLANTS_SUCCESS,
        data: [{ name: 'Plant1' } as Plant],
      })
    ).toEqual({
      ...initialState,
      plantList: [{ name: 'Plant1' }],
    });
  });

  it('should replace the value of plants on success', () => {
    initialState = { plantList: [{ name: 'Plant1' } as Plant] };
    expect(
      reducer(initialState, {
        type: ACTIONS.GET_PLANTS_SUCCESS,
        data: [{ name: 'Plant2' } as Plant],
      })
    ).toEqual({
      ...initialState,
      plantList: [{ name: 'Plant2' }],
    });
  });

  it('should do nothing if result is missing', () => {
    initialState = { plantList: [{ name: 'Plant1' } as Plant] };
    expect(
      reducer(initialState, {
        type: ACTIONS.GET_PLANTS_SUCCESS,
        data: null as unknown as Plant[],
      })
    ).toEqual({
      ...initialState,
      plantList: [{ name: 'Plant1' }],
    });
  });
});
