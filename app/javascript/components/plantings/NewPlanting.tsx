import React, { useEffect } from 'react';
import { connect, useDispatch } from 'react-redux';
import AddItem from '../AddItem';
import { addPlantingRequest } from '../../api/plantings';
import PlantingModal, { PlantingModalOptions } from '../modals/PlantingModal';
import plantsSelector from '../../store/selectors/plants-selector';
import loadingSelector from '../../store/selectors/loading-selector';
import loadPlants from '../../effects/load_plants';
import ACTIONS from '../../store/actions/actionTypes';
import type { Plant, PlantingFormValues, RootState } from '../../types/models';

interface NewPlantingProps {
  locationId: string;
  plants: Plant[];
  loading: boolean;
}

function NewPlanting({
  locationId,
  plants,
  loading,
}: NewPlantingProps): React.ReactElement {
  const dispatch = useDispatch();
  useEffect(() => {
    if (!plants.length && !loading) {
      loadPlants()(dispatch);
    }
  }, [plants, loading, dispatch]);

  const successAction = (response: unknown) => {
    dispatch({ type: ACTIONS.ADD_PLANTING_SUCCESS, data: response });
  };

  return (
    <AddItem<PlantingFormValues, PlantingModalOptions>
      addAction={addPlantingRequest(locationId)}
      successAction={successAction}
      buttonText="Create new planting +"
      modalForm={(props) => <PlantingModal {...props} />}
      formOptions={{ plantOption: plants }}
    />
  );
}

function mapStateToProps(state: RootState) {
  return {
    plants: plantsSelector(state),
    loading: loadingSelector(state),
  };
}

export default connect(mapStateToProps)(NewPlanting);
