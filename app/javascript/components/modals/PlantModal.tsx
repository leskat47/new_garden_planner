import React, { useEffect, useState } from 'react';
import {
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Stack,
  TextField,
} from '@mui/material';
import type { Plant, PlantFormValues } from '../../types/models';
import type { ModalFormProps } from '../AddItem';

interface PlantFormState {
  name: string;
  exposure: string;
  moisture: string;
  foliage_color: string;
  flowering: boolean;
  flower_season: string;
  flower_color: string;
  description: string;
}

const INITIAL_VALUES: PlantFormState = {
  name: '',
  exposure: '',
  moisture: '',
  foliage_color: '',
  flowering: false,
  flower_season: '',
  flower_color: '',
  description: '',
};

function toFormState(plant?: Plant | null): PlantFormState {
  if (!plant) return INITIAL_VALUES;
  return {
    name: plant.name || '',
    exposure: plant.exposure || '',
    moisture: plant.moisture || '',
    foliage_color: plant.foliage_color || '',
    flowering: Boolean(plant.flowering),
    flower_season: plant.flower_season || '',
    flower_color: plant.flower_color || '',
    description: plant.description || '',
  };
}

interface PlantModalProps extends ModalFormProps<PlantFormValues> {
  initialValues?: Plant | null;
}

function PlantModal({
  handleFinish,
  handleCancel,
  visible,
  initialValues = null,
}: PlantModalProps): React.ReactElement {
  const [values, setValues] = useState<PlantFormState>(() =>
    toFormState(initialValues)
  );

  useEffect(() => {
    if (visible) {
      setValues(toFormState(initialValues));
    }
  }, [visible, initialValues]);

  const resetForm = () => setValues(INITIAL_VALUES);

  const handleChange =
    (field: keyof PlantFormState) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const value =
        field === 'flowering' ? event.target.checked : event.target.value;
      setValues((prev) => ({
        ...prev,
        [field]: value,
        ...(field === 'flowering' && !value
          ? { flower_season: '', flower_color: '' }
          : {}),
      }));
    };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload: PlantFormValues = values.flowering
      ? values
      : {
          ...values,
          flowering: false,
          flower_season: null,
          flower_color: null,
        };
    handleFinish(payload, resetForm);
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
        {initialValues ? 'Edit Plant' : 'New Plant'}
      </DialogTitle>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Name"
              placeholder="Input your plant name"
              value={values.name}
              onChange={handleChange('name')}
              required
              fullWidth
            />
            <TextField
              label="Exposure"
              placeholder="Input your plant exposure"
              value={values.exposure}
              onChange={handleChange('exposure')}
              required
              fullWidth
            />
            <TextField
              label="Moisture"
              placeholder="Input your plant's moisture needs"
              value={values.moisture}
              onChange={handleChange('moisture')}
              required
              fullWidth
            />
            <TextField
              label="Foliage Color"
              placeholder="Input your plant's foliage color"
              value={values.foliage_color}
              onChange={handleChange('foliage_color')}
              required
              fullWidth
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={values.flowering}
                  onChange={handleChange('flowering')}
                />
              }
              label="Flowering"
            />
            {values.flowering && (
              <>
                <TextField
                  label="Flower Season"
                  placeholder="Input flower season"
                  value={values.flower_season}
                  onChange={handleChange('flower_season')}
                  required
                  fullWidth
                />
                <TextField
                  label="Flower Color"
                  placeholder="Input flower color"
                  value={values.flower_color}
                  onChange={handleChange('flower_color')}
                  required
                  fullWidth
                />
              </>
            )}
            <TextField
              label="Description"
              placeholder="Plant description"
              value={values.description}
              onChange={handleChange('description')}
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

export default PlantModal;
