import React from 'react';
import AddItem from '../AddItem';
import { addPlant } from '../../api/plants';
import PlantModal from '../modals/PlantModal';
import type { PlantFormValues } from '../../types/models';

interface NewPlantProps {
  reloadPlants: () => void;
}

function NewPlant({ reloadPlants }: NewPlantProps): React.ReactElement {
  return (
    <AddItem<PlantFormValues>
      addAction={addPlant}
      successAction={reloadPlants}
      buttonText="Create new plant +"
      modalForm={(props) => <PlantModal {...props} />}
    />
  );
}

export default NewPlant;
