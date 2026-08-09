const User = require("../models/userModel");
const Doctor = require("../models/doctorModel");
const Appointment = require("../models/appointmentModel");

// Get all users
const getAllUsersController = async (req, res) => {
  try {
    const users = await User.find({ isAdmin: false }).select("-password");
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Get all doctors
const getAllDoctorsController = async (req, res) => {
  try {
    const doctors = await Doctor.find({});
    res.status(200).json({ success: true, data: doctors });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Approve doctor
const approveDoctorController = async (req, res) => {
  try {
    const { doctorId } = req.body;
    const doctor = await Doctor.findByIdAndUpdate(
      doctorId,
      { status: "approved" },
      { new: true }
    );

    // Update user's isDoctor flag
    await User.findByIdAndUpdate(doctor.userId, { isDoctor: true });

    // Notify the doctor user
    const doctorUser = await User.findById(doctor.userId);
    doctorUser.notifications.push({
      type: "doctor-account-approved",
      message: "Congratulations! Your doctor account has been approved.",
      data: { onClickPath: "/doctor/profile" },
      createdAt: Date.now(),
    });
    await doctorUser.save();

    res
      .status(200)
      .json({ success: true, message: "Doctor approved successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Reject doctor
const rejectDoctorController = async (req, res) => {
  try {
    const { doctorId } = req.body;
    const doctor = await Doctor.findByIdAndUpdate(
      doctorId,
      { status: "rejected" },
      { new: true }
    );

    await User.findByIdAndUpdate(doctor.userId, { isDoctor: false });

    const doctorUser = await User.findById(doctor.userId);
    doctorUser.notifications.push({
      type: "doctor-account-rejected",
      message: "Your doctor account application has been rejected.",
      data: { onClickPath: "/" },
      createdAt: Date.now(),
    });
    await doctorUser.save();

    res
      .status(200)
      .json({ success: true, message: "Doctor rejected successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Block / Unblock user
const blockUserController = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId);
    user.isBlocked = !user.isBlocked;
    await user.save();
    res.status(200).json({
      success: true,
      message: `User ${user.isBlocked ? "blocked" : "unblocked"} successfully`,
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Get all appointments (admin view)
const getAllAppointmentsController = async (req, res) => {
  try {
    const appointments = await Appointment.find({}).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: appointments });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

const updateAppointmentController = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const { date, time, status } = req.body;

    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ success: false, message: "Appointment not found" });
    }

    if (date && time) {
      const existing = await Appointment.findOne({
        doctorId: appointment.doctorId,
        date,
        time,
        status: { $ne: "rejected" },
        _id: { $ne: appointmentId },
      });
      if (existing) {
        return res.status(400).json({
          success: false,
          message: "This time slot is already booked. Please choose another slot.",
        });
      }
    }

    if (date) appointment.date = date;
    if (time) appointment.time = time;
    if (status) appointment.status = status;

    await appointment.save();

    const user = await User.findById(appointment.userId);
    if (user) {
      user.notifications.push({
        type: "appointment-updated",
        message: "Your appointment was updated by admin.",
        data: { appointmentId, onClickPath: "/appointments" },
        createdAt: Date.now(),
      });
      await user.save();
    }

    res.status(200).json({ success: true, message: "Appointment updated successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

module.exports = {
  getAllUsersController,
  getAllDoctorsController,
  approveDoctorController,
  rejectDoctorController,
  blockUserController,
  getAllAppointmentsController,
  updateAppointmentController,
};
