import React, { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import axios from "../../utils/axiosInstance";
import { Table, Tag, Button, message, Popconfirm, Modal, Form, InputNumber, TimePicker } from "antd";
import dayjs from "dayjs";

const AdminDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const getDoctors = async () => {
    try {
      const res = await axios.get("/admin/get-all-doctors");
      if (res.data.success) setDoctors(res.data.data);
    } catch (error) {
      message.error("Failed to load doctors");
    }
  };

  const approveDoctor = async (doctorId) => {
    try {
      const res = await axios.post("/admin/approve-doctor", { doctorId });
      if (res.data.success) {
        message.success("Doctor approved!");
        getDoctors();
      }
    } catch (error) {
      message.error("Failed to approve doctor");
    }
  };

  const rejectDoctor = async (doctorId) => {
    try {
      const res = await axios.post("/admin/reject-doctor", { doctorId });
      if (res.data.success) {
        message.success("Doctor rejected");
        getDoctors();
      }
    } catch (error) {
      message.error("Failed to reject doctor");
    }
  };

  useEffect(() => {
    getDoctors();
  }, []);

  const openEditModal = (record) => {
    setEditingDoctor(record);
    form.setFieldsValue({
      fees: record.fees,
      timings: [dayjs(record.timings?.start, "HH:mm"), dayjs(record.timings?.end, "HH:mm")],
    });
    setIsModalVisible(true);
  };

  const handleUpdate = async (values) => {
    try {
      const payload = {
        fees: values.fees,
        timings: { start: values.timings[0].format("HH:mm"), end: values.timings[1].format("HH:mm") },
      };
      const res = await axios.put(`/admin/update-doctor/${editingDoctor._id}`, payload);
      if (res.data.success) {
        message.success("Doctor updated successfully");
        setIsModalVisible(false);
        setEditingDoctor(null);
        getDoctors();
      }
    } catch (error) {
      message.error(error.response?.data?.message || "Failed to update doctor");
    }
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setEditingDoctor(null);
    form.resetFields();
  };

  const columns = [
    {
      title: "Name",
      render: (_, record) => `Dr. ${record.firstName} ${record.lastName}`,
    },
    { title: "Specialization", dataIndex: "specialization" },
    { title: "Experience", dataIndex: "experience", render: (v) => `${v} yrs` },
    { title: "Fees", dataIndex: "fees", render: (v) => `₹${v}` },
    {
      title: "Status",
      dataIndex: "status",
      render: (status) => {
        const colors = { pending: "orange", approved: "green", rejected: "red" };
        return <Tag color={colors[status]}>{status.toUpperCase()}</Tag>;
      },
    },
    {
      title: "Actions",
      render: (_, record) => (
        <div className="d-flex gap-2">
          <Button size="small" onClick={() => openEditModal(record)}>Edit</Button>
          {record.status !== "approved" && (
            <Popconfirm
              title="Approve this doctor?"
              onConfirm={() => approveDoctor(record._id)}
            >
              <Button type="primary" size="small">Approve</Button>
            </Popconfirm>
          )}
          {record.status !== "rejected" && (
            <Popconfirm
              title="Reject this doctor?"
              onConfirm={() => rejectDoctor(record._id)}
            >
              <Button danger size="small">Reject</Button>
            </Popconfirm>
          )}
        </div>
      ),
    },
  ];

  return (
    <Layout>
      <h4 className="mb-4">Manage Doctors</h4>
      <Table
        columns={columns}
        dataSource={doctors}
        rowKey="_id"
        scroll={{ x: true }}
      />

      <Modal
        title="Edit Doctor"
        open={isModalVisible}
        onCancel={handleCancel}
        onOk={() => form.submit()}
        okText="Save"
      >
        <Form form={form} layout="vertical" onFinish={handleUpdate}>
          <Form.Item label="Fees" name="fees" rules={[{ required: true, message: "Please enter fees" }]}> 
            <InputNumber style={{ width: '100%' }} min={0} />
          </Form.Item>
          <Form.Item label="Timings" name="timings" rules={[{ required: true, message: "Please select timings" }]}>
            <TimePicker.RangePicker format="HH:mm" style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  );
};

export default AdminDoctors;
