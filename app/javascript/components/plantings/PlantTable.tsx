import React, { useState } from 'react';
import { connect, useDispatch } from 'react-redux';
import PlantDataTable from '../PlantDataTable';
import NewPlanting from './NewPlanting';
import PlantingModal from '../modals/PlantingModal';
import ACTIONS from '../../store/actions/actionTypes';
import { deletePlanting, updatePlanting } from '../../api/plantings';
import loadAreas from '../../effects/load_areas';
import plantsSelector from '../../store/selectors/plants-selector';
import type {
  Plant,
  Planting,
  PlantingFormValues,
  RootState,
} from '../../types/models';

interface PlantTableProps {
  plantingIds?: Array<string | number>;
  locationId: string;
  plantingList?: Record<string, Planting>;
  plants: Plant[];
}

function PlantTable({
  plantingIds,
  locationId,
  plantingList,
  plants,
}: PlantTableProps): React.ReactElement {
  const dispatch = useDispatch();
  const [editingPlanting, setEditingPlanting] = useState<Planting | null>(null);

  const updatePlantings = ({ id }: { id: string | number }) => {
    dispatch({ type: ACTIONS.REMOVE_PLANTING, data: { id, locationId } });
  };

  const plantDetails: Plant[] = (plantingIds || [])
    .map((plantingId) => {
      const planting = plantingList?.[String(plantingId)];
      if (!planting) return null;
      const plant = planting.plant;
      return {
        name: plant.name,
        key: plantingId,
        id: plantingId,
        exposure: plant.exposure,
        moisture: plant.moisture,
        foliage_color: plant.foliage_color,
        flowering: plant.flowering,
        flower_season: plant.flower_season,
        flower_color: plant.flower_color,
        description: plant.description,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const handleEditRow = (row: Plant) => {
    const planting = plantingList?.[String(row.id)];
    if (planting) {
      setEditingPlanting(planting);
    }
  };

  const handleEditSubmit = (values: PlantingFormValues) => {
    if (!editingPlanting) return;
    updatePlanting({
      locationId,
      id: editingPlanting.id,
      values,
      successAction: () => {
        setEditingPlanting(null);
        loadAreas()(dispatch);
      },
    });
  };

  return (
    <>
      <PlantDataTable
        dataSource={plantDetails}
        deleteText="Are you sure you want to delete this plant?"
        onDelete={(id) => {
          deletePlanting({ locationId, id, updatePlantings });
        }}
        onEdit={handleEditRow}
        pageSize={8}
      />
      <NewPlanting locationId={locationId} />
      <PlantingModal
        visible={Boolean(editingPlanting)}
        initialValues={editingPlanting}
        formOptions={{ plantOption: plants }}
        handleCancel={() => setEditingPlanting(null)}
        handleFinish={handleEditSubmit}
      />
    </>
  );
}

function mapStateToProps(state: RootState) {
  return {
    plantingList: state.garden.plantings,
    plants: plantsSelector(state),
  };
}

export default connect(mapStateToProps)(PlantTable);
