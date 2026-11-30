import type { Area, RootState } from '../../types/models';

export default (state: Partial<RootState>): Record<string, Area> | null =>
  (state.garden && state.garden.areas) || null;
