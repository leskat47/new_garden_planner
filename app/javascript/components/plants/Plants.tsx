import React, { useEffect, useState } from 'react';
import { useDispatch, connect } from 'react-redux';
import type { Dispatch } from 'redux';
import AppLayout from '../AppLayout';
import NewPlant from './NewPlant';
import PlantDataTable from '../PlantDataTable';
import PlantModal from '../modals/PlantModal';
import loadPlants from '../../effects/load_plants';
import plantsSelector from '../../store/selectors/plants-selector';
import loadingSelector from '../../store/selectors/loading-selector';
import { deletePlant, updatePlant } from '../../api/plants';
import type { Plant, PlantFormValues, RootState } from '../../types/models';

interface PlantsProps {
  plants: Plant[];
  loading: boolean;
  dispatch: Dispatch;
}

function Plants({ plants, loading }: PlantsProps): React.ReactElement {
  const dispatch = useDispatch();
  const [editingPlant, setEditingPlant] = useState<Plant | null>(null);

  useEffect(() => {
    if (!plants.length && !loading) {
      loadPlants()(dispatch);
    }
  }, [plants, loading, dispatch]);

  const reloadPlants = () => {
    loadPlants()(dispatch);
  };

  const handleEditSubmit = (values: PlantFormValues) => {
    if (!editingPlant) return;
    updatePlant(editingPlant.id, values, () => {
      setEditingPlant(null);
      reloadPlants();
    });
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
        onEdit={(plant) => setEditingPlant(plant)}
        pageSize={10}
      />
      <NewPlant reloadPlants={reloadPlants} />
      <PlantModal
        visible={Boolean(editingPlant)}
        initialValues={editingPlant}
        handleCancel={() => setEditingPlant(null)}
        handleFinish={handleEditSubmit}
      />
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
