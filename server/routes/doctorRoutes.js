const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const {
  getDoctorProfileController,
  getDoctorByIdController,
  updateDoctorProfileController,
  getDoctorAppointmentsController,
  approveAppointmentController,
  rejectAppointmentController,
  checkBookingAvailabilityController,
} = require("../controllers/doctorController");

// GET /api/v1/doctor/get-doctor-profile
router.get("/get-doctor-profile", authMiddleware, getDoctorProfileController);

// GET /api/v1/doctor/get-doctor-by-id/:doctorId
router.get("/get-doctor-by-id/:doctorId", authMiddleware, getDoctorByIdController);

// PUT /api/v1/doctor/update-doctor-profile
router.put("/update-doctor-profile/:doctorId?", authMiddleware, updateDoctorProfileController);

// GET /api/v1/doctor/get-doctor-appointments
router.get("/get-doctor-appointments", authMiddleware, getDoctorAppointmentsController);

// POST /api/v1/doctor/approve-appointment
router.post("/approve-appointment", authMiddleware, approveAppointmentController);

// POST /api/v1/doctor/reject-appointment
router.post("/reject-appointment", authMiddleware, rejectAppointmentController);

// POST /api/v1/doctor/check-booking-availability
router.post("/check-booking-availability", authMiddleware, checkBookingAvailabilityController);

module.exports = router;
