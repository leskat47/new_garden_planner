import type { RootState } from '../../types/models';

export default (state: Partial<RootState>): boolean =>
  (state.loadingStatus && state.loadingStatus.loading) || false;
