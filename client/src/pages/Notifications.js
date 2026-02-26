import React from "react";
import Layout from "../components/Layout";
import { Tabs, message, Button, List, Typography } from "antd";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "../utils/axiosInstance";
import { setUser } from "../redux/features/userSlice";

const { Text } = Typography;

const Notifications = () => {
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const markAllRead = async () => {
    try {
      const res = await axios.post("/user/mark-all-notifications");
      if (res.data.success) {
        message.success("All notifications marked as read");
        const userRes = await axios.get("/user/get-user");
        dispatch(setUser(userRes.data.data));
      }
    } catch (error) {
      message.error("Failed to mark notifications");
    }
  };

  const deleteAll = async () => {
    try {
      const res = await axios.post("/user/delete-all-notifications");
      if (res.data.success) {
        message.success("All notifications cleared");
        const userRes = await axios.get("/user/get-user");
        dispatch(setUser(userRes.data.data));
      }
    } catch (error) {
      message.error("Failed to delete notifications");
    }
  };

  const items = [
    {
      key: "1",
      label: `Unread (${user?.notifications?.length || 0})`,
      children: (
        <div>
          <div className="d-flex justify-content-end mb-3">
            <Button type="primary" onClick={markAllRead}>
              Mark All Read
            </Button>
          </div>
          <List
            itemLayout="horizontal"
            dataSource={user?.notifications || []}
            locale={{ emptyText: "No unread notifications" }}
            renderItem={(item) => (
              <List.Item
                className="bg-white rounded p-3 mb-2"
                style={{ cursor: "pointer", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}
                onClick={() => navigate(item.data?.onClickPath || "/")}
              >
                <Text>{item.message}</Text>
              </List.Item>
            )}
          />
        </div>
      ),
    },
    {
      key: "2",
      label: `Read (${user?.seenNotifications?.length || 0})`,
      children: (
        <div>
          <div className="d-flex justify-content-end mb-3">
            <Button danger onClick={deleteAll}>
              Delete All
            </Button>
          </div>
          <List
            itemLayout="horizontal"
            dataSource={user?.seenNotifications || []}
            locale={{ emptyText: "No read notifications" }}
            renderItem={(item) => (
              <List.Item
                className="bg-white rounded p-3 mb-2"
                style={{ opacity: 0.6, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}
              >
                <Text>{item.message}</Text>
              </List.Item>
            )}
          />
        </div>
      ),
    },
  ];

  return (
    <Layout>
      <h4 className="mb-4">Notifications</h4>
      <Tabs defaultActiveKey="1" items={items} />
    </Layout>
  );
};

export default Notifications;
