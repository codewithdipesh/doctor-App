const Doctor = require("../models/doctorModel");
const User = require("../models/userModel");
const Appointment = require("../models/appointmentModel");

// Get doctor profile by userId
const getDoctorProfileController = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ userId: req.user.id });
    if (!doctor) {
      return res
        .status(404)
        .json({ success: false, message: "Doctor profile not found" });
    }
    res.status(200).json({ success: true, data: doctor });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Get doctor by doctorId
const getDoctorByIdController = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.doctorId);
    if (!doctor) {
      return res
        .status(404)
        .json({ success: false, message: "Doctor not found" });
    }
    res.status(200).json({ success: true, data: doctor });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Update doctor profile
const updateDoctorProfileController = async (req, res) => {
  try {
    const targetDoctorId = req.params.doctorId || req.body.doctorId;
    const currentDoctor = targetDoctorId
      ? await Doctor.findById(targetDoctorId)
      : await Doctor.findOne({ userId: req.user.id });

    if (!currentDoctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor profile not found",
      });
    }

    if (!req.user.isAdmin && currentDoctor.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You can only update your own doctor profile",
      });
    }

    const updateData = { ...req.body };
    delete updateData.doctorId;
    delete updateData.userId;

    const doctor = await Doctor.findByIdAndUpdate(
      targetDoctorId || currentDoctor._id,
      updateData,
      { new: true }
    );

    res.status(200).json({ success: true, message: "Profile updated", data: doctor });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Get doctor appointments
const getDoctorAppointmentsController = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ userId: req.user.id });
    if (!doctor) {
      return res
        .status(404)
        .json({ success: false, message: "Doctor not found" });
    }
    const appointments = await Appointment.find({ doctorId: doctor._id }).sort({
      createdAt: -1,
    });
    res.status(200).json({ success: true, data: appointments });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Approve appointment
const approveAppointmentController = async (req, res) => {
  try {
    const { appointmentId, userId } = req.body;

    await Appointment.findByIdAndUpdate(appointmentId, { status: "approved" });

    const user = await User.findById(userId);
    user.notifications.push({
      type: "appointment-approved",
      message: "Your appointment has been approved by the doctor.",
      data: { appointmentId, onClickPath: "/appointments" },
      createdAt: Date.now(),
    });
    await user.save();

    res
      .status(200)
      .json({ success: true, message: "Appointment approved successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Reject appointment
const rejectAppointmentController = async (req, res) => {
  try {
    const { appointmentId, userId } = req.body;

    await Appointment.findByIdAndUpdate(appointmentId, { status: "rejected" });

    const user = await User.findById(userId);
    user.notifications.push({
      type: "appointment-rejected",
      message: "Your appointment has been rejected by the doctor.",
      data: { appointmentId, onClickPath: "/appointments" },
      createdAt: Date.now(),
    });
    await user.save();

    res
      .status(200)
      .json({ success: true, message: "Appointment rejected successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Check booking availability
const checkBookingAvailabilityController = async (req, res) => {
  try {
    const { doctorId, date, time } = req.body;
    const existing = await Appointment.findOne({
      doctorId,
      date,
      time,
      status: { $ne: "rejected" },
    });

    if (existing) {
      return res
        .status(200)
        .json({ success: false, message: "This time slot is not available" });
    }

    res
      .status(200)
      .json({ success: true, message: "This slot is available" });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

module.exports = {
  getDoctorProfileController,
  getDoctorByIdController,
  updateDoctorProfileController,
  getDoctorAppointmentsController,
  approveAppointmentController,
  rejectAppointmentController,
  checkBookingAvailabilityController,
};
