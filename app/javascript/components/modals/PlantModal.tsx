import React, { useEffect, useState } from 'react';
import {
  Autocomplete,
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  InputLabel,
  ListItemText,
  MenuItem,
  Select,
  Stack,
  TextField,
  createFilterOptions,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';
import type { Plant, PlantFormValues } from '../../types/models';
import type { ModalFormProps } from '../AddItem';

const FLOWER_SEASONS = [
  'spring',
  'summer',
  'autumn',
  'winter',
  'year-round',
] as const;

const INITIAL_FLOWER_COLORS = [
  'blue',
  'light pink',
  'light purple',
  'orange',
  'pink',
  'purple',
  'red',
  'yellow',
];

interface ColorOption {
  inputValue?: string;
  label: string;
}

const filter = createFilterOptions<ColorOption>();

interface PlantFormState {
  name: string;
  exposure: string;
  moisture: string;
  foliage_color: string;
  flowering: boolean;
  flower_season: string[];
  flower_color: string;
  description: string;
}

const INITIAL_VALUES: PlantFormState = {
  name: '',
  exposure: '',
  moisture: '',
  foliage_color: '',
  flowering: false,
  flower_season: [],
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
    flower_season: plant.flower_season
      ? plant.flower_season
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      : [],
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
  const [customColors, setCustomColors] = useState<string[]>([]);

  useEffect(() => {
    if (visible) {
      const next = toFormState(initialValues);
      setValues(next);
      if (
        next.flower_color &&
        !INITIAL_FLOWER_COLORS.includes(next.flower_color)
      ) {
        setCustomColors((prev) =>
          prev.includes(next.flower_color)
            ? prev
            : [...prev, next.flower_color]
        );
      }
    }
  }, [visible, initialValues]);

  const colorOptions: ColorOption[] = [
    ...INITIAL_FLOWER_COLORS,
    ...customColors,
  ]
    .sort((a, b) => a.localeCompare(b))
    .map((color) => ({ label: color }));

  const resetForm = () => setValues(INITIAL_VALUES);

  const handleChange =
    (field: Exclude<keyof PlantFormState, 'flower_season' | 'flower_color'>) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const value =
        field === 'flowering' ? event.target.checked : event.target.value;
      setValues((prev) => ({
        ...prev,
        [field]: value,
        ...(field === 'flowering' && !value
          ? { flower_season: [], flower_color: '' }
          : {}),
      }));
    };

  const handleFlowerSeasonChange = (event: SelectChangeEvent<string[]>) => {
    const val = event.target.value;
    setValues((prev) => ({
      ...prev,
      flower_season: typeof val === 'string' ? val.split(',') : val,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload: PlantFormValues = values.flowering
      ? {
          ...values,
          flower_season: values.flower_season.join(', '),
        }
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
        {initialValues ? 'Edit Plant' : 'Add New Plant ...'}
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
                <FormControl fullWidth required>
                  <InputLabel id="flower-season-label">
                    Flower Season
                  </InputLabel>
                  <Select
                    labelId="flower-season-label"
                    label="Flower Season"
                    multiple
                    value={values.flower_season}
                    onChange={handleFlowerSeasonChange}
                    renderValue={(selected) => selected.join(', ')}
                  >
                    {FLOWER_SEASONS.map((season) => (
                      <MenuItem key={season} value={season}>
                        <Checkbox
                          checked={values.flower_season.includes(season)}
                        />
                        <ListItemText primary={season} />
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <Autocomplete<ColorOption, false, false, true>
                  freeSolo
                  selectOnFocus
                  clearOnBlur
                  handleHomeEndKeys
                  options={colorOptions}
                  value={values.flower_color ? { label: values.flower_color } : null}
                  onChange={(_event, newValue) => {
                    if (typeof newValue === 'string') {
                      const trimmed = newValue.trim();
                      if (
                        trimmed &&
                        !INITIAL_FLOWER_COLORS.includes(trimmed) &&
                        !customColors.includes(trimmed)
                      ) {
                        setCustomColors((prev) => [...prev, trimmed]);
                      }
                      setValues((prev) => ({ ...prev, flower_color: trimmed }));
                    } else if (newValue && newValue.inputValue) {
                      const created = newValue.inputValue.trim();
                      if (
                        created &&
                        !INITIAL_FLOWER_COLORS.includes(created) &&
                        !customColors.includes(created)
                      ) {
                        setCustomColors((prev) => [...prev, created]);
                      }
                      setValues((prev) => ({ ...prev, flower_color: created }));
                    } else {
                      setValues((prev) => ({
                        ...prev,
                        flower_color: newValue ? newValue.label : '',
                      }));
                    }
                  }}
                  onInputChange={(_event, newInputValue, reason) => {
                    if (reason === 'input') {
                      setValues((prev) => ({
                        ...prev,
                        flower_color: newInputValue,
                      }));
                    }
                  }}
                  filterOptions={(options, params) => {
                    const filtered = filter(options, params);
                    const { inputValue } = params;
                    const trimmed = inputValue.trim();
                    const isExisting = options.some(
                      (option) =>
                        option.label.toLowerCase() === trimmed.toLowerCase()
                    );
                    if (trimmed !== '' && !isExisting) {
                      filtered.push({
                        inputValue: trimmed,
                        label: `Add "${trimmed}"`,
                      });
                    }
                    return filtered;
                  }}
                  getOptionLabel={(option) => {
                    if (typeof option === 'string') return option;
                    if (option.inputValue) return option.inputValue;
                    return option.label;
                  }}
                  renderOption={(props, option) => {
                    const { key, ...optionProps } = props;
                    return (
                      <li key={key} {...optionProps}>
                        {option.label}
                      </li>
                    );
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Flower Color"
                      placeholder="Select or create flower color"
                      required
                      fullWidth
                    />
                  )}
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
