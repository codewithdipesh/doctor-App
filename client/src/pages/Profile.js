import React, { useEffect } from "react";
import Layout from "../components/Layout";
import { Form, Input, Button, message } from "antd";
import { useSelector, useDispatch } from "react-redux";
import axios from "../utils/axiosInstance";
import { setUser } from "../redux/features/userSlice";

const Profile = () => {
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  useEffect(() => {
    if (user) {
      form.setFieldsValue({ name: user.name, phone: user.phone, address: user.address });
    }
  }, [user]);

  const onFinish = async (values) => {
    try {
      const res = await axios.put("/user/update-profile", values);
      if (res.data.success) {
        message.success("Profile updated!");
        dispatch(setUser(res.data.data));
      }
    } catch (error) {
      message.error("Failed to update profile");
    }
  };

  return (
    <Layout>
      <h4 className="mb-4">My Profile</h4>
      <div className="row">
        <div className="col-md-6">
          <div className="card p-4">
            <Form layout="vertical" form={form} onFinish={onFinish}>
              <Form.Item label="Full Name" name="name" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
              <Form.Item label="Email">
                <Input value={user?.email} disabled />
              </Form.Item>
              <Form.Item label="Phone" name="phone">
                <Input placeholder="Your phone number" />
              </Form.Item>
              <Form.Item label="Address" name="address">
                <Input.TextArea rows={3} placeholder="Your address" />
              </Form.Item>
              <Button type="primary" htmlType="submit">
                Save Changes
              </Button>
            </Form>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card p-4 text-center">
            <div
              className="rounded-circle bg-primary d-inline-flex align-items-center justify-content-center mx-auto mb-3"
              style={{ width: 80, height: 80 }}
            >
              <i className="fa-solid fa-user text-white" style={{ fontSize: 32 }}></i>
            </div>
            <h5>{user?.name}</h5>
            <p className="text-muted">{user?.email}</p>
            {user?.isAdmin && <span className="badge bg-danger">Admin</span>}
            {user?.isDoctor && <span className="badge bg-success">Doctor</span>}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
