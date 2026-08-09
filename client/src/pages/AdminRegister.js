import React from "react";
import { Form, Input, Button, message } from "antd";
import { useNavigate } from "react-router-dom";
import axios from "../utils/axiosInstance";
import { useDispatch } from "react-redux";
import { showLoading, hideLoading } from "../redux/features/alertSlice";

const AdminRegister = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onFinish = async (values) => {
    try {
      dispatch(showLoading());
      const res = await axios.post("/auth/register-admin", values);
      dispatch(hideLoading());
      if (res.data.success) {
        message.success("Admin account created. Please login.");
        navigate("/login");
      } else {
        message.error(res.data.message || "Registration failed");
      }
    } catch (error) {
      dispatch(hideLoading());
      message.error(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h3>Create Admin Account</h3>
        <p className="text-muted mb-4">Create a new admin using a master key.</p>
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Please enter name" }]}
          >
            <Input placeholder="Admin name" size="large" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: "Please enter email" }, { type: "email", message: "Enter a valid email" }]}
          >
            <Input placeholder="Admin email" size="large" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please enter password" }]}
          >
            <Input.Password placeholder="Password" size="large" />
          </Form.Item>

          <Form.Item
            label="Master Key"
            name="masterKey"
            rules={[{ required: true, message: "Master key is required" }]}
          >
            <Input placeholder="Master admin key" size="large" />
          </Form.Item>

          <Button type="primary" htmlType="submit" block size="large">
            Create Admin
          </Button>
        </Form>
      </div>
    </div>
  );
};

export default AdminRegister;
