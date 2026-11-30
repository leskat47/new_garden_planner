import React, { useState } from "react";
import PropTypes from 'prop-types';
import Button from "@mui/material/Button";

function AddItem({ addAction, successAction, buttonText, modalForm, formOptions }) {
  const [visible, setVisibility] = useState(false);

  const handleCancel = (resetForm) => {
    setVisibility(false);
    if (typeof resetForm === 'function') {
      resetForm();
    }
  };

  const handleFinish = (values, resetForm) => {
    const onSuccess = (result = null) => {
      handleCancel(resetForm);
      successAction(result);
    };
    addAction(values, onSuccess);
  };

  const showModal = () => {
    setVisibility(true);
  };

  return (
    <>
      <Button variant="contained" data-testid="add-item" onClick={showModal} sx={{ mt: 2 }}>
        {buttonText}
      </Button>
      {modalForm({ handleFinish, handleCancel, visible, formOptions })}
    </>
  );
}

AddItem.propTypes = {
  addAction: PropTypes.func.isRequired,
  successAction: PropTypes.func.isRequired,
  buttonText: PropTypes.string.isRequired,
  modalForm: PropTypes.func.isRequired,
  formOptions: PropTypes.object
};

export default AddItem;
