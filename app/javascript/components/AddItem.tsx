import React, { useState } from 'react';
import Button from '@mui/material/Button';

export interface ModalFormProps<TValues, TOptions = unknown> {
  handleFinish: (values: TValues, resetForm?: () => void) => void;
  handleCancel: (resetForm?: () => void) => void;
  visible: boolean;
  formOptions?: TOptions;
}

interface AddItemProps<TValues, TOptions = unknown> {
  addAction: (values: TValues, onSuccess: (result?: unknown) => void) => void;
  successAction: (result?: unknown) => void;
  buttonText: string;
  modalForm: (props: ModalFormProps<TValues, TOptions>) => React.ReactNode;
  formOptions?: TOptions;
}

function AddItem<TValues, TOptions = unknown>({
  addAction,
  successAction,
  buttonText,
  modalForm,
  formOptions,
}: AddItemProps<TValues, TOptions>): React.ReactElement {
  const [visible, setVisibility] = useState(false);

  const handleCancel = (resetForm?: () => void) => {
    setVisibility(false);
    if (typeof resetForm === 'function') {
      resetForm();
    }
  };

  const handleFinish = (values: TValues, resetForm?: () => void) => {
    const onSuccess = (result: unknown = null) => {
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
      <Button
        variant="contained"
        data-testid="add-item"
        onClick={showModal}
        sx={{ mt: 2 }}
      >
        {buttonText}
      </Button>
      {modalForm({ handleFinish, handleCancel, visible, formOptions })}
    </>
  );
}

export default AddItem;
