import React from "react";
import Layout from "../components/Layout";
import { Form, Input, TimePicker, InputNumber, Button, Row, Col, message } from "antd";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "../utils/axiosInstance";
import { showLoading, hideLoading } from "../redux/features/alertSlice";
import dayjs from "dayjs";

const ApplyDoctor = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onFinish = async (values) => {
    try {
      dispatch(showLoading());
      const timings = {
        start: values.timings[0].format("HH:mm"),
        end: values.timings[1].format("HH:mm"),
      };

      const res = await axios.post("/user/apply-doctor", {
        ...values,
        timings,
      });

      dispatch(hideLoading());
      if (res.data.success) {
        message.success("Application submitted! Waiting for admin approval.");
        navigate("/");
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      dispatch(hideLoading());
      message.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <Layout>
      <h4 className="mb-4">Apply for Doctor Account</h4>
      <Form layout="vertical" onFinish={onFinish}>
        <h6 className="text-muted mb-3">Personal Information</h6>
        <Row gutter={16}>
          <Col xs={24} md={8}>
            <Form.Item label="First Name" name="firstName" rules={[{ required: true }]}>
              <Input placeholder="First Name" />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item label="Last Name" name="lastName" rules={[{ required: true }]}>
              <Input placeholder="Last Name" />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item
              label="Phone"
              name="phone"
              rules={[{ required: true }]}
            >
              <Input placeholder="Phone Number" />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item
              label="Email"
              name="email"
              rules={[{ required: true, type: "email" }]}
            >
              <Input placeholder="Email" />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item label="Website" name="website">
              <Input placeholder="Website (optional)" />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item label="Address" name="address" rules={[{ required: true }]}>
              <Input placeholder="Clinic Address" />
            </Form.Item>
          </Col>
        </Row>

        <h6 className="text-muted mb-3 mt-2">Professional Information</h6>
        <Row gutter={16}>
          <Col xs={24} md={8}>
            <Form.Item
              label="Specialization"
              name="specialization"
              rules={[{ required: true }]}
            >
              <Input placeholder="e.g. Cardiologist" />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item
              label="Experience (years)"
              name="experience"
              rules={[{ required: true }]}
            >
              <Input placeholder="Years of experience" />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item
              label="Consultation Fees (₹)"
              name="fees"
              rules={[{ required: true }]}
            >
              <InputNumber
                placeholder="Fees"
                style={{ width: "100%" }}
                min={0}
              />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item
              label="Available Timings"
              name="timings"
              rules={[{ required: true, message: "Please select timings" }]}
            >
              <TimePicker.RangePicker format="HH:mm" style={{ width: "100%" }} />
            </Form.Item>
          </Col>
        </Row>

        <Button type="primary" htmlType="submit" size="large">
          Submit Application
        </Button>
      </Form>
    </Layout>
  );
};

export default ApplyDoctor;
