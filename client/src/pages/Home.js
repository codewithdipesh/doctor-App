import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import axios from "../utils/axiosInstance";
import { useNavigate } from "react-router-dom";
import { message, Row, Col, Card } from "antd";

const Home = () => {
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();

  const getAllDoctors = async () => {
    try {
      const res = await axios.get("/user/get-all-doctors");
      if (res.data.success) {
        setDoctors(res.data.data);
      }
    } catch (error) {
      message.error("Failed to load doctors");
    }
  };

  useEffect(() => {
    getAllDoctors();
  }, []);

  return (
    <Layout>
      <h4 className="mb-4">Available Doctors</h4>
      <Row gutter={[16, 16]}>
        {doctors.length === 0 ? (
          <Col span={24}>
            <p className="text-muted">No approved doctors available yet.</p>
          </Col>
        ) : (
          doctors.map((doctor) => (
            <Col xs={24} sm={12} md={8} lg={6} key={doctor._id}>
              <Card
                className="doctor-card"
                hoverable
                onClick={() => navigate(`/booking/${doctor._id}`)}
              >
                <div className="text-center mb-3">
                  <div
                    className="rounded-circle bg-primary d-inline-flex align-items-center justify-content-center"
                    style={{ width: 60, height: 60 }}
                  >
                    <i className="fa-solid fa-user-doctor text-white fs-4"></i>
                  </div>
                </div>
                <h6 className="text-center mb-1">
                  Dr. {doctor.firstName} {doctor.lastName}
                </h6>
                <p className="text-center text-muted small mb-2">
                  {doctor.specialization}
                </p>
                <div className="d-flex justify-content-between text-muted small">
                  <span>
                    <i className="fa-solid fa-briefcase me-1"></i>
                    {doctor.experience} yrs
                  </span>
                  <span>
                    <i className="fa-solid fa-indian-rupee-sign me-1"></i>
                    {doctor.fees}
                  </span>
                </div>
                <div className="mt-2 text-muted small">
                  <i className="fa-solid fa-clock me-1"></i>
                  {doctor.timings?.start} - {doctor.timings?.end}
                </div>
              </Card>
            </Col>
          ))
        )}
      </Row>
    </Layout>
  );
};

export default Home;
