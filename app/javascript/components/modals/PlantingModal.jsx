import React, { useState } from "react";
import PropTypes from 'prop-types';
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
} from "@mui/material";

const INITIAL_VALUES = {
  date_planted: "",
  plant_id: "",
  description: "",
};

function PlantingModal({ handleFinish, handleCancel, visible, formOptions }) {
  const [values, setValues] = useState(INITIAL_VALUES);

  const resetForm = () => setValues(INITIAL_VALUES);

  const handleChange = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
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
      <DialogTitle>Add New Planting...</DialogTitle>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Planting Date"
              type="date"
              value={values.date_planted}
              onChange={handleChange("date_planted")}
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
                onChange={handleChange("plant_id")}
              >
                {formOptions.plantOption.map((plant) => (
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
              onChange={handleChange("description")}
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

PlantingModal.propTypes = {
  handleFinish: PropTypes.func.isRequired,
  handleCancel: PropTypes.func.isRequired,
  visible: PropTypes.bool.isRequired,
  formOptions: PropTypes.object.isRequired
};

export default PlantingModal;
