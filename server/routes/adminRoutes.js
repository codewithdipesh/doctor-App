const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const { adminMiddleware } = require("../middlewares/roleMiddleware");
const {
  getAllUsersController,
  getAllDoctorsController,
  approveDoctorController,
  rejectDoctorController,
  blockUserController,
  getAllAppointmentsController,
  updateAppointmentController,
} = require("../controllers/adminController");
const { updateDoctorProfileController } = require("../controllers/doctorController");

// GET /api/v1/admin/get-all-users
router.get("/get-all-users", authMiddleware, adminMiddleware, getAllUsersController);

// GET /api/v1/admin/get-all-doctors
router.get("/get-all-doctors", authMiddleware, adminMiddleware, getAllDoctorsController);

// POST /api/v1/admin/approve-doctor
router.post("/approve-doctor", authMiddleware, adminMiddleware, approveDoctorController);

// POST /api/v1/admin/reject-doctor
router.post("/reject-doctor", authMiddleware, adminMiddleware, rejectDoctorController);

// PUT /api/v1/admin/block-user/:userId
router.put("/block-user/:userId", authMiddleware, adminMiddleware, blockUserController);

// GET /api/v1/admin/get-all-appointments
router.get("/get-all-appointments", authMiddleware, adminMiddleware, getAllAppointmentsController);

// PUT /api/v1/admin/update-appointment/:appointmentId
router.put(
  "/update-appointment/:appointmentId",
  authMiddleware,
  adminMiddleware,
  updateAppointmentController
);

// PUT /api/v1/admin/update-doctor/:doctorId
router.put(
  "/update-doctor/:doctorId",
  authMiddleware,
  adminMiddleware,
  updateDoctorProfileController
);

module.exports = router;
