import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import type { Dispatch } from 'redux';
import loadAreas from '../effects/load_areas';
import AppLayout from './AppLayout';
import Locations from './Locations';
import areasSelector from '../store/selectors/areas-selector';
import loadingSelector from '../store/selectors/loading-selector';
import type { Area, RootState } from '../types/models';

interface AreasProps {
  areas: Record<string, Area> | null;
  loading: boolean;
  dispatch: Dispatch;
}

function Areas({ areas, loading, dispatch }: AreasProps): React.ReactElement {
  useEffect(() => {
    if (!areas && !loading) {
      loadAreas()(dispatch);
    }
  }, [areas, loading, dispatch]);

  if (loading) {
    return <div className="loading">loading...</div>;
  }

  return (
    <AppLayout>
      <h1>Areas</h1>
      {areas &&
        Object.values(areas).map((area, i) => (
          <div key={area.id ?? i}>
            <h2>{area.name}</h2>
            <Locations locationIds={area.locations} />
          </div>
        ))}
    </AppLayout>
  );
}

function mapStateToProps(state: RootState) {
  return {
    areas: areasSelector(state),
    loading: loadingSelector(state),
  };
}

export default connect(mapStateToProps)(Areas);
