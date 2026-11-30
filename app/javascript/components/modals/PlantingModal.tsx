import React, { useEffect, useState } from 'react';
import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';
import type { Plant, Planting, PlantingFormValues } from '../../types/models';
import type { ModalFormProps } from '../AddItem';

export interface PlantingModalOptions {
  plantOption: Plant[];
}

const INITIAL_VALUES: PlantingFormValues = {
  date_planted: '',
  plant_id: '',
  description: '',
};

function toFormState(planting?: Planting | null): PlantingFormValues {
  if (!planting) return INITIAL_VALUES;
  return {
    date_planted: planting.date_planted || '',
    plant_id: planting.plant?.id ?? '',
    description: planting.description || '',
  };
}

interface PlantingModalProps
  extends ModalFormProps<PlantingFormValues, PlantingModalOptions> {
  initialValues?: Planting | null;
}

function PlantingModal({
  handleFinish,
  handleCancel,
  visible,
  formOptions,
  initialValues = null,
}: PlantingModalProps): React.ReactElement {
  const [values, setValues] = useState<PlantingFormValues>(() =>
    toFormState(initialValues)
  );

  useEffect(() => {
    if (visible) {
      setValues(toFormState(initialValues));
    }
  }, [visible, initialValues]);

  const resetForm = () => setValues(INITIAL_VALUES);

  const handleTextChange =
    (field: 'date_planted' | 'description') =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handlePlantChange = (event: SelectChangeEvent<string | number>) => {
    setValues((prev) => ({ ...prev, plant_id: event.target.value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleFinish(values, resetForm);
  };

  return (
    <Dialog
      open={visible}
      onClose={() => handleCancel(resetForm)}
      data-testid="add-plant-modal"
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {initialValues ? 'Edit Planting' : 'Add New Planting'}
      </DialogTitle>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Planting Date"
              type="date"
              value={values.date_planted}
              onChange={handleTextChange('date_planted')}
              slotProps={{ inputLabel: { shrink: true } }}
              required
              fullWidth
            />
            <FormControl fullWidth required>
              <InputLabel id="planting-plant-label">Plant</InputLabel>
              <Select
                labelId="planting-plant-label"
                label="Plant"
                value={values.plant_id}
                onChange={handlePlantChange}
              >
                {(formOptions?.plantOption || []).map((plant) => (
                  <MenuItem key={plant.key || plant.id} value={plant.id}>
                    {plant.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Description"
              placeholder="Plant description"
              value={values.description}
              onChange={handleTextChange('description')}
              required
              fullWidth
            />
            <Button
              type="submit"
              variant="contained"
              data-testid="add-plant-submit"
            >
              Submit
            </Button>
          </Stack>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default PlantingModal;
