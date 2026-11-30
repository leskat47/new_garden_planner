import React from 'react';
import { connect, useDispatch } from 'react-redux';
import PropTypes from 'prop-types';
import PlantDataTable from '../PlantDataTable';
import NewPlanting from './NewPlanting';
import ACTIONS from '../../store/actions/actionTypes';
import { deletePlanting } from '../../api/plantings';

function PlantTable({ plantingIds, locationId, plantingList }) {
  const dispatch = useDispatch();
  const updatePlantings = ({ id }) => {
    dispatch({ type: ACTIONS.REMOVE_PLANTING, data: { id, locationId } });
  };

  const plantDetails = (plantingIds || []).map((plantingId) => {
    const plant = plantingList[plantingId].plant;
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
      description: plant.description
    };
  });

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

PlantTable.propTypes = {
  plantingIds: PropTypes.array,
  locationId: PropTypes.string,
  plantingList: PropTypes.object
};

function mapStateToProps(state) {
  return {
    plantingList: state.garden.plantings,
  };
}

export default connect(mapStateToProps)(PlantTable);
