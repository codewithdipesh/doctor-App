import React, { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import axios from "../../utils/axiosInstance";
import { Table, Tag, Button, message, Popconfirm } from "antd";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);

  const getUsers = async () => {
    try {
      const res = await axios.get("/admin/get-all-users");
      if (res.data.success) setUsers(res.data.data);
    } catch (error) {
      message.error("Failed to load users");
    }
  };

  const toggleBlock = async (userId) => {
    try {
      const res = await axios.put(`/admin/block-user/${userId}`);
      if (res.data.success) {
        message.success(res.data.message);
        getUsers();
      }
    } catch (error) {
      message.error("Failed to update user status");
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Email", dataIndex: "email" },
    {
      title: "Doctor",
      dataIndex: "isDoctor",
      render: (val) =>
        val ? <Tag color="green">Yes</Tag> : <Tag color="default">No</Tag>,
    },
    {
      title: "Status",
      dataIndex: "isBlocked",
      render: (isBlocked) =>
        isBlocked ? (
          <Tag color="red">Blocked</Tag>
        ) : (
          <Tag color="green">Active</Tag>
        ),
    },
    {
      title: "Action",
      render: (_, record) => (
        <Popconfirm
          title={`${record.isBlocked ? "Unblock" : "Block"} this user?`}
          onConfirm={() => toggleBlock(record._id)}
        >
          <Button
            type={record.isBlocked ? "primary" : "default"}
            danger={!record.isBlocked}
            size="small"
          >
            {record.isBlocked ? "Unblock" : "Block"}
          </Button>
        </Popconfirm>
      ),
    },
  ];

  return (
    <Layout>
      <h4 className="mb-4">Manage Users</h4>
      <Table
        columns={columns}
        dataSource={users}
        rowKey="_id"
        scroll={{ x: true }}
      />
    </Layout>
  );
};

export default AdminUsers;
