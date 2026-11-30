import plantsSelector from './plants-selector';
import type { Plant, RootState } from '../../types/models';

describe('plants selector', () => {
  it('returns plants if they exist', () => {
    const state = {
      plants: { plantList: [{ name: 'Plant1' }] },
    } as unknown as Partial<RootState>;
    const expected = [{ name: 'Plant1' }];
    expect(plantsSelector(state)).toEqual(expected);
  });

  it('returns an empty list if there are no plants loaded', () => {
    const state: Partial<RootState> = { plants: {} };
    const expected: Plant[] = [];
    expect(plantsSelector(state)).toEqual(expected);
  });
});
