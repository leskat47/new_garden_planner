import React, { useEffect } from 'react';
import { useDispatch, connect } from 'react-redux';
import type { Dispatch } from 'redux';
import AppLayout from '../AppLayout';
import NewPlant from './NewPlant';
import PlantDataTable from '../PlantDataTable';
import loadPlants from '../../effects/load_plants';
import plantsSelector from '../../store/selectors/plants-selector';
import loadingSelector from '../../store/selectors/loading-selector';
import { deletePlant } from '../../api/plants';
import type { Plant, RootState } from '../../types/models';

interface PlantsProps {
  plants: Plant[];
  loading: boolean;
  dispatch: Dispatch;
}

function Plants({ plants, loading }: PlantsProps): React.ReactElement {
  const dispatch = useDispatch();
  useEffect(() => {
    if (!plants.length && !loading) {
      loadPlants()(dispatch);
    }
  }, [plants, loading, dispatch]);

  const reloadPlants = () => {
    loadPlants()(dispatch);
  };

  return (
    <AppLayout>
      <h1>Plants</h1>
      <PlantDataTable
        dataSource={plants}
        deleteText="Are you sure you want to delete this plant?"
        onDelete={(id) => {
          deletePlant(id, reloadPlants);
        }}
        pageSize={10}
      />
      <NewPlant reloadPlants={reloadPlants} />
    </AppLayout>
  );
}

function mapStateToProps(state: RootState) {
  return {
    plants: plantsSelector(state),
    loading: loadingSelector(state),
  };
}

export default connect(mapStateToProps)(Plants);
