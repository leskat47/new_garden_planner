import { Popconfirm } from "antd";
import React from "react";

function PlantTableColumns({delete_text, onDelete}) {
  return [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name)
    },
    {
      title: "Exposure",
      dataIndex: "exposure",
      key: "exposure",
      sorter: (a, b) => a.exposure.localeCompare(b.exposure)
    },
    {
      title: "Moisture",
      dataIndex: "moisture",
      key: "moisture",
      sorter: (a, b) => a.moisture.localeCompare(b.moisture),
    },
    {
      title: "Foliage Color",
      dataIndex: "foliage_color",
      key: "foliage_color",
    },
    {
      title: "Flowering",
      dataIndex: "flowering",
      key: "flowering",
      render: (flowering) => (flowering ? "Yes" : "No"),
    },
    {
      title: "Flower Season",
      dataIndex: "flower_season",
      key: "flower_season",
    },
    {
      title: "Flower Color",
      dataIndex: "flower_color",
      key: "flower_color",
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "",
      key: "action",
      render: (_text, record) => (
        <Popconfirm
          title={delete_text}
          onConfirm={() => onDelete(record.id)}
          okText="Yes"
          cancelText="No">
          <a href="#" type="danger">
            Delete{" "}
          </a>
        </Popconfirm>
      ),
    },
  ];
}

export default PlantTableColumns
