import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import axios from "../utils/axiosInstance";
import { Table, Tag, message } from "antd";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);

  const getAppointments = async () => {
    try {
      const res = await axios.get("/user/get-appointments");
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

  const columns = [
    {
      title: "Doctor",
      dataIndex: "doctorInfo",
      render: (doctorInfo) =>
        `Dr. ${doctorInfo?.firstName} ${doctorInfo?.lastName}`,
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
        return <Tag color={colors[status] || "default"}>{status.toUpperCase()}</Tag>;
      },
    },
  ];

  return (
    <Layout>
      <h4 className="mb-4">My Appointments</h4>
      <Table
        columns={columns}
        dataSource={appointments}
        rowKey="_id"
        scroll={{ x: true }}
      />
    </Layout>
  );
};

export default Appointments;
