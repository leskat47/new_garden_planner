import React from 'react';
import { connect, useDispatch } from 'react-redux';
import PlantDataTable from '../PlantDataTable';
import NewPlanting from './NewPlanting';
import ACTIONS from '../../store/actions/actionTypes';
import { deletePlanting } from '../../api/plantings';
import type { Plant, Planting, RootState } from '../../types/models';

interface PlantTableProps {
  plantingIds?: Array<string | number>;
  locationId: string;
  plantingList?: Record<string, Planting>;
}

function PlantTable({
  plantingIds,
  locationId,
  plantingList,
}: PlantTableProps): React.ReactElement {
  const dispatch = useDispatch();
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

  return (
    <>
      <PlantDataTable
        dataSource={plantDetails}
        deleteText="Are you sure you want to delete this plant?"
        onDelete={(id) => {
          deletePlanting({ locationId, id, updatePlantings });
        }}
        pageSize={8}
      />
      <NewPlanting locationId={locationId} />
    </>
  );
}

function mapStateToProps(state: RootState) {
  return {
    plantingList: state.garden.plantings,
  };
}

export default connect(mapStateToProps)(PlantTable);
