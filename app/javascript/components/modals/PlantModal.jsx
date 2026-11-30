import React from "react";
import PropTypes from 'prop-types';
import { Button, Checkbox, Form, Input, Modal } from "antd";

function PlantModal({ handleFinish, handleCancel, visible }) {
  const [form] = Form.useForm();
  const isFlowering = Form.useWatch('flowering', form);

  const onFinish = (values) => {
    const payload = values.flowering
      ? values
      : { ...values, flowering: false, flower_season: null, flower_color: null };
    handleFinish(payload, form);
  };

  return (
    <Modal title="Add New Plant ..." open={visible} data-testid='add-plant-modal' onCancel={() => handleCancel(form)} footer={null}>
      <Form form={form} layout="vertical" initialValues={{ flowering: false }} onFinish={onFinish}>
        <Form.Item name="name" label="Name" rules={[{ required: true, message: "Please input your plant name" }]}>
          <Input placeholder="Input your plant name" />
        </Form.Item>

        <Form.Item name="exposure" label="Exposure" rules={[{ required: true, message: "Please input the sun exposure" }]}>
          <Input placeholder="Input your plant exposure" />
        </Form.Item>

        <Form.Item name="moisture" label="Moisture" rules={[{ required: true, message: "Please input the moisture needs" }]}>
          <Input placeholder="Input your plant's moisture needs" />
        </Form.Item>

        <Form.Item name="foliage_color" label="Foliage Color" rules={[{ required: true, message: "Please input the foliage color" }]}>
          <Input placeholder="Input your plant's foliage color" />
        </Form.Item>

        <Form.Item name="flowering" label="Flowering" valuePropName="checked">
          <Checkbox />
        </Form.Item>

        {isFlowering && (
          <>
            <Form.Item name="flower_season" label="Flower Season" rules={[{ required: true, message: "Please input the flower season" }]}>
              <Input placeholder="Input flower season" />
            </Form.Item>

            <Form.Item name="flower_color" label="Flower Color" rules={[{ required: true, message: "Please input the flower color" }]}>
              <Input placeholder="Input flower color" />
            </Form.Item>
          </>
        )}

        <Form.Item name="description" label="Description" rules={[{ required: true, message: "Please input a description" }]}>
          <Input placeholder="Plant description" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" data-testid='add-plant-submit' htmlType="submit">
            Submit
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
}

PlantModal.propTypes = {
  handleFinish: PropTypes.func.isRequired,
  handleCancel: PropTypes.func.isRequired,
  visible: PropTypes.bool.isRequired
};

export default PlantModal;
