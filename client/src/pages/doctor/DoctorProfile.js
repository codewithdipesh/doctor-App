import React, { useEffect } from "react";
import Layout from "../../components/Layout";
import { Form, Input, InputNumber, TimePicker, Row, Col, Button, message } from "antd";
import axios from "../../utils/axiosInstance";
import { useDispatch } from "react-redux";
import { showLoading, hideLoading } from "../../redux/features/alertSlice";
import dayjs from "dayjs";

const DoctorProfile = () => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  const getDoctorProfile = async () => {
    try {
      dispatch(showLoading());
      const res = await axios.get("/doctor/get-doctor-profile");
      dispatch(hideLoading());
      if (res.data.success) {
        const doctor = res.data.data;
        form.setFieldsValue({
          ...doctor,
          timings: [
            dayjs(doctor.timings?.start, "HH:mm"),
            dayjs(doctor.timings?.end, "HH:mm"),
          ],
        });
      }
    } catch (error) {
      dispatch(hideLoading());
      message.error("Failed to load profile");
    }
  };

  useEffect(() => {
    getDoctorProfile();
  }, []);

  const onFinish = async (values) => {
    try {
      dispatch(showLoading());
      const timings = {
        start: values.timings[0].format("HH:mm"),
        end: values.timings[1].format("HH:mm"),
      };
      const res = await axios.put("/doctor/update-doctor-profile", {
        ...values,
        timings,
      });
      dispatch(hideLoading());
      if (res.data.success) {
        message.success("Profile updated!");
      }
    } catch (error) {
      dispatch(hideLoading());
      message.error("Failed to update profile");
    }
  };

  return (
    <Layout>
      <h4 className="mb-4">Doctor Profile</h4>
      <Form layout="vertical" form={form} onFinish={onFinish}>
        <h6 className="text-muted mb-3">Personal Information</h6>
        <Row gutter={16}>
          <Col xs={24} md={8}>
            <Form.Item label="First Name" name="firstName" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item label="Last Name" name="lastName" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item label="Phone" name="phone" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item label="Email" name="email" rules={[{ required: true, type: "email" }]}>
              <Input />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item label="Website" name="website">
              <Input />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item label="Address" name="address" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
          </Col>
        </Row>

        <h6 className="text-muted mb-3 mt-2">Professional Information</h6>
        <Row gutter={16}>
          <Col xs={24} md={8}>
            <Form.Item label="Specialization" name="specialization" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item label="Experience (years)" name="experience" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item label="Consultation Fees (₹)" name="fees" rules={[{ required: true }]}>
              <InputNumber style={{ width: "100%" }} min={0} />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item label="Available Timings" name="timings" rules={[{ required: true }]}>
              <TimePicker.RangePicker format="HH:mm" style={{ width: "100%" }} />
            </Form.Item>
          </Col>
        </Row>

        <Button type="primary" htmlType="submit" size="large">
          Save Changes
        </Button>
      </Form>
    </Layout>
  );
};

export default DoctorProfile;
