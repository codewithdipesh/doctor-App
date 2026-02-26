import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { useParams } from "react-router-dom";
import axios from "../utils/axiosInstance";
import { DatePicker, TimePicker, Button, message, Card, Descriptions } from "antd";
import { useSelector } from "react-redux";
import dayjs from "dayjs";

const Booking = () => {
  const { doctorId } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const { user } = useSelector((state) => state.user);

  const getDoctorData = async () => {
    try {
      const res = await axios.get(`/doctor/get-doctor-by-id/${doctorId}`);
      if (res.data.success) {
        setDoctor(res.data.data);
      }
    } catch (error) {
      message.error("Failed to load doctor info");
    }
  };

  useEffect(() => {
    getDoctorData();
  }, [doctorId]);

  const handleBooking = async () => {
    if (!date || !time) {
      return message.error("Please select both date and time");
    }

    try {
      const res = await axios.post("/user/book-appointment", {
        doctorId,
        date: date.format("DD-MM-YYYY"),
        time: time.format("HH:mm"),
        doctorInfo: doctor,
        userInfo: user,
      });

      if (res.data.success) {
        message.success("Appointment booked successfully!");
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      message.error(error.response?.data?.message || "Booking failed");
    }
  };

  if (!doctor) return <Layout><p>Loading doctor info...</p></Layout>;

  return (
    <Layout>
      <h4 className="mb-4">Book Appointment</h4>
      <Card className="mb-4">
        <Descriptions title={`Dr. ${doctor.firstName} ${doctor.lastName}`} bordered column={2}>
          <Descriptions.Item label="Specialization">{doctor.specialization}</Descriptions.Item>
          <Descriptions.Item label="Experience">{doctor.experience} years</Descriptions.Item>
          <Descriptions.Item label="Fees">₹{doctor.fees}</Descriptions.Item>
          <Descriptions.Item label="Phone">{doctor.phone}</Descriptions.Item>
          <Descriptions.Item label="Address" span={2}>{doctor.address}</Descriptions.Item>
          <Descriptions.Item label="Timings" span={2}>
            {doctor.timings?.start} - {doctor.timings?.end}
          </Descriptions.Item>
        </Descriptions>
      </Card>

      <Card title="Select Appointment Slot">
        <div className="d-flex gap-3 flex-wrap align-items-end">
          <div>
            <label className="form-label">Select Date</label>
            <br />
            <DatePicker
              disabledDate={(current) => current && current < dayjs().startOf("day")}
              onChange={(val) => setDate(val)}
              size="large"
            />
          </div>
          <div>
            <label className="form-label">Select Time</label>
            <br />
            <TimePicker
              format="HH:mm"
              onChange={(val) => setTime(val)}
              size="large"
            />
          </div>
          <Button type="primary" size="large" onClick={handleBooking}>
            Book Appointment
          </Button>
        </div>
      </Card>
    </Layout>
  );
};

export default Booking;
