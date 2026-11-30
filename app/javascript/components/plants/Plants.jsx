import React, { useEffect } from 'react';
import { useDispatch, connect } from 'react-redux';
import PropTypes from 'prop-types';
import AppLayout from '../AppLayout';
import NewPlant from "./NewPlant";
import PlantDataTable from '../PlantDataTable';
import loadPlants from '../../effects/load_plants';
import plantsSelector from '../../store/selectors/plants-selector';
import loadingSelector from '../../store/selectors/loading-selector';
import { deletePlant } from '../../api/plants';

function Plants({ plants, loading }) {
  const dispatch = useDispatch();
  useEffect(() => {
    !plants.length && !loading && dispatch(loadPlants());
  }, [plants, dispatch]);

  const reloadPlants = () => {
    dispatch(loadPlants());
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

Plants.propTypes = {
  plants: PropTypes.array.isRequired,
  loading: PropTypes.bool.isRequired,
  dispatch: PropTypes.func.isRequired,
};

function mapStateToProps(state) {
  return {
    plants: plantsSelector(state),
    loading: loadingSelector(state)
  };
}

export default connect(mapStateToProps)(Plants);
