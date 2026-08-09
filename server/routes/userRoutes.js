const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const {
  getUserController,
  updateProfileController,
  applyDoctorController,
  getAllDoctorsController,
  bookAppointmentController,
  getUserAppointmentsController,
  markAllNotificationsController,
  deleteAllNotificationsController,
} = require("../controllers/userController");

// GET /api/v1/user/get-user
router.get("/get-user", authMiddleware, getUserController);

// PUT /api/v1/user/update-profile
router.put("/update-profile/:userId?", authMiddleware, updateProfileController);

// POST /api/v1/user/apply-doctor
router.post("/apply-doctor", authMiddleware, applyDoctorController);

// GET /api/v1/user/get-all-doctors
router.get("/get-all-doctors", authMiddleware, getAllDoctorsController);

// POST /api/v1/user/book-appointment
router.post("/book-appointment", authMiddleware, bookAppointmentController);

// GET /api/v1/user/get-appointments
router.get("/get-appointments", authMiddleware, getUserAppointmentsController);

// POST /api/v1/user/mark-all-notifications
router.post("/mark-all-notifications", authMiddleware, markAllNotificationsController);

// POST /api/v1/user/delete-all-notifications
router.post("/delete-all-notifications", authMiddleware, deleteAllNotificationsController);

module.exports = router;
