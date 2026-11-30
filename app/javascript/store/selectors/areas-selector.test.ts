import areasSelector from './areas-selector';
import type { RootState } from '../../types/models';

describe('areas selector', () => {
  it('returns areas if they exist', () => {
    const state = {
      garden: { areas: { 1: { name: 'Area1' } } },
    } as unknown as Partial<RootState>;
    const expected = { 1: { name: 'Area1' } };
    expect(areasSelector(state)).toEqual(expected);
  });

  it('returns an empty list if there are no areas loaded', () => {
    const state: Partial<RootState> = { garden: {} };
    const expected = null;
    expect(areasSelector(state)).toEqual(expected);
  });
});
