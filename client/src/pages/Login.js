import React from "react";
import { Form, Input, Button, message } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "../utils/axiosInstance";
import { showLoading, hideLoading } from "../redux/features/alertSlice";
import { clearUser } from "../redux/features/userSlice";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onFinish = async (values) => {
    try {
      dispatch(clearUser());
      dispatch(showLoading());
      const res = await axios.post("/auth/login", values);
      dispatch(hideLoading());

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        message.success("Login successful!");
        navigate("/");
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      dispatch(hideLoading());
      message.error(error.response?.data?.message || "Login failed");
    }
  };

  const handleAdminLogin = async () => {
    const adminCredentials = {
      email: process.env.REACT_APP_ADMIN_EMAIL || "admin@doctorapp.com",
      password: process.env.REACT_APP_ADMIN_PASSWORD || "admin123456",
    };

    await onFinish(adminCredentials);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h3>Welcome Back</h3>
        <p className="text-muted mb-4">Login to your DoctorApp account</p>

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Enter a valid email" },
            ]}
          >
            <Input placeholder="Enter your email" size="large" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please enter your password" }]}
          >
            <Input.Password placeholder="Enter your password" size="large" />
          </Form.Item>

          <Button type="primary" htmlType="submit" block size="large">
            Login
          </Button>

          <Button type="default" block size="large" style={{ marginTop: 10 }} onClick={handleAdminLogin}>
            Login as Admin
          </Button>
        </Form>

        <div className="text-center mt-3">
          <span className="text-muted">Don't have an account? </span>
          <Link to="/register">Register here</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
