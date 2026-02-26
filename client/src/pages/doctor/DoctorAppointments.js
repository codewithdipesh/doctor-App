import React, { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import axios from "../../utils/axiosInstance";
import { Table, Tag, Button, message, Popconfirm } from "antd";

const DoctorAppointments = () => {
  const [appointments, setAppointments] = useState([]);

  const getAppointments = async () => {
    try {
      const res = await axios.get("/doctor/get-doctor-appointments");
      if (res.data.success) setAppointments(res.data.data);
    } catch (error) {
      message.error("Failed to load appointments");
    }
  };

  const approveAppointment = async (appointmentId, userId) => {
    try {
      const res = await axios.post("/doctor/approve-appointment", {
        appointmentId,
        userId,
      });
      if (res.data.success) {
        message.success("Appointment approved!");
        getAppointments();
      }
    } catch (error) {
      message.error("Failed to approve appointment");
    }
  };

  const rejectAppointment = async (appointmentId, userId) => {
    try {
      const res = await axios.post("/doctor/reject-appointment", {
        appointmentId,
        userId,
      });
      if (res.data.success) {
        message.success("Appointment rejected");
        getAppointments();
      }
    } catch (error) {
      message.error("Failed to reject appointment");
    }
  };

  useEffect(() => {
    getAppointments();
  }, []);

  const columns = [
    {
      title: "Patient",
      dataIndex: "userInfo",
      render: (info) => info?.name || "N/A",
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
        return <Tag color={colors[status]}>{status.toUpperCase()}</Tag>;
      },
    },
    {
      title: "Actions",
      render: (_, record) => (
        <div className="d-flex gap-2">
          {record.status === "pending" && (
            <>
              <Popconfirm
                title="Approve this appointment?"
                onConfirm={() =>
                  approveAppointment(record._id, record.userId)
                }
              >
                <Button type="primary" size="small">Approve</Button>
              </Popconfirm>
              <Popconfirm
                title="Reject this appointment?"
                onConfirm={() =>
                  rejectAppointment(record._id, record.userId)
                }
              >
                <Button danger size="small">Reject</Button>
              </Popconfirm>
            </>
          )}
        </div>
      ),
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

export default DoctorAppointments;
