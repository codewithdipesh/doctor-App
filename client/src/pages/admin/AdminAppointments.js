import React, { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import axios from "../../utils/axiosInstance";
import { Table, Tag, Button, message, Modal, Form, DatePicker, TimePicker, Select } from "antd";
import dayjs from "dayjs";

const { Option } = Select;

const AdminAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const getAppointments = async () => {
    try {
      const res = await axios.get("/admin/get-all-appointments");
      if (res.data.success) {
        setAppointments(res.data.data);
      }
    } catch (error) {
      message.error("Failed to load appointments");
    }
  };

  useEffect(() => {
    getAppointments();
  }, []);

  const openEditModal = (record) => {
    setEditingAppointment(record);
    form.setFieldsValue({
      date: dayjs(record.date, "DD-MM-YYYY"),
      time: dayjs(record.time, "HH:mm"),
      status: record.status,
    });
    setIsModalVisible(true);
  };

  const handleUpdate = async (values) => {
    try {
      const payload = {
        date: values.date.format("DD-MM-YYYY"),
        time: values.time.format("HH:mm"),
        status: values.status,
      };
      const res = await axios.put(
        `/admin/update-appointment/${editingAppointment._id}`,
        payload
      );
      if (res.data.success) {
        message.success("Appointment updated successfully");
        setIsModalVisible(false);
        setEditingAppointment(null);
        getAppointments();
      }
    } catch (error) {
      message.error(error.response?.data?.message || "Failed to update appointment");
    }
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setEditingAppointment(null);
    form.resetFields();
  };

  const columns = [
    {
      title: "Patient",
      dataIndex: "userInfo",
      render: (userInfo) => userInfo?.name || "-",
    },
    {
      title: "Doctor",
      dataIndex: "doctorInfo",
      render: (doctorInfo) => `Dr. ${doctorInfo?.firstName} ${doctorInfo?.lastName}`,
    },
    {
      title: "Specialization",
      dataIndex: "doctorInfo",
      render: (doctorInfo) => doctorInfo?.specialization,
    },
    { title: "Date", dataIndex: "date" },
    { title: "Time", dataIndex: "time" },
    {
      title: "Status",
      dataIndex: "status",
      render: (status) => {
        const colors = {
          pending: "orange",
          approved: "green",
          rejected: "red",
          completed: "blue",
        };
        return <Tag color={colors[status] || "default"}>{status?.toUpperCase()}</Tag>;
      },
    },
    {
      title: "Actions",
      render: (_, record) => (
        <div className="d-flex gap-2">
          <Button type="primary" size="small" onClick={() => openEditModal(record)}>
            Edit
          </Button>
        </div>
      ),
    },
  ];

  return (
    <Layout>
      <h4 className="mb-4">Manage Appointments</h4>
      <Table columns={columns} dataSource={appointments} rowKey="_id" scroll={{ x: true }} />

      <Modal
        title="Edit Appointment"
        open={isModalVisible}
        onCancel={handleCancel}
        onOk={() => form.submit()}
        okText="Save"
      >
        <Form form={form} layout="vertical" onFinish={handleUpdate}>
          <Form.Item
            label="Date"
            name="date"
            rules={[{ required: true, message: "Please select the appointment date" }]}
          >
            <DatePicker format="DD-MM-YYYY" style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item
            label="Time"
            name="time"
            rules={[{ required: true, message: "Please select the appointment time" }]}
          >
            <TimePicker format="HH:mm" style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item
            label="Status"
            name="status"
            rules={[{ required: true, message: "Please select a status" }]}
          >
            <Select>
              <Option value="pending">Pending</Option>
              <Option value="approved">Approved</Option>
              <Option value="rejected">Rejected</Option>
              <Option value="completed">Completed</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  );
};

export default AdminAppointments;
