import React, { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import axios from "../../utils/axiosInstance";
import { Table, Tag, Button, message, Popconfirm } from "antd";

const AdminDoctors = () => {
  const [doctors, setDoctors] = useState([]);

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
    </Layout>
  );
};

export default AdminDoctors;
