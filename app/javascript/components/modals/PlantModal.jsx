import React, { useState } from "react";
import PropTypes from 'prop-types';
import {
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Stack,
  TextField,
} from "@mui/material";

const INITIAL_VALUES = {
  name: "",
  exposure: "",
  moisture: "",
  foliage_color: "",
  flowering: false,
  flower_season: "",
  flower_color: "",
  description: "",
};

function PlantModal({ handleFinish, handleCancel, visible }) {
  const [values, setValues] = useState(INITIAL_VALUES);

  const resetForm = () => setValues(INITIAL_VALUES);

  const handleChange = (field) => (event) => {
    const value = field === "flowering" ? event.target.checked : event.target.value;
    setValues((prev) => ({
      ...prev,
      [field]: value,
      ...(field === "flowering" && !value ? { flower_season: "", flower_color: "" } : {}),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const payload = values.flowering
      ? values
      : { ...values, flowering: false, flower_season: null, flower_color: null };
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
      <DialogTitle>Add New Plant ...</DialogTitle>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Name"
              placeholder="Input your plant name"
              value={values.name}
              onChange={handleChange("name")}
              required
              fullWidth
            />
            <TextField
              label="Exposure"
              placeholder="Input your plant exposure"
              value={values.exposure}
              onChange={handleChange("exposure")}
              required
              fullWidth
            />
            <TextField
              label="Moisture"
              placeholder="Input your plant's moisture needs"
              value={values.moisture}
              onChange={handleChange("moisture")}
              required
              fullWidth
            />
            <TextField
              label="Foliage Color"
              placeholder="Input your plant's foliage color"
              value={values.foliage_color}
              onChange={handleChange("foliage_color")}
              required
              fullWidth
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={values.flowering}
                  onChange={handleChange("flowering")}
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
                  onChange={handleChange("flower_season")}
                  required
                  fullWidth
                />
                <TextField
                  label="Flower Color"
                  placeholder="Input flower color"
                  value={values.flower_color}
                  onChange={handleChange("flower_color")}
                  required
                  fullWidth
                />
              </>
            )}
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

PlantModal.propTypes = {
  handleFinish: PropTypes.func.isRequired,
  handleCancel: PropTypes.func.isRequired,
  visible: PropTypes.bool.isRequired
};

export default PlantModal;
