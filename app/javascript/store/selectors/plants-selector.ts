import type { Plant, RootState } from '../../types/models';

export default (state: Partial<RootState>): Plant[] =>
  state.plants?.plantList || [];
