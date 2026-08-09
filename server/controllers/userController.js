const User = require("../models/userModel");
const Doctor = require("../models/doctorModel");
const Appointment = require("../models/appointmentModel");

// Get user profile
const getUserController = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Update user profile
const updateProfileController = async (req, res) => {
  try {
    const targetUserId = req.params.userId || req.body.userId || req.user.id;
    const allowedFields = ["name", "phone", "address", "email", "isAdmin", "isDoctor", "isBlocked"];
    const updateData = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updateData[field] = req.body[field];
      }
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid profile fields were provided",
      });
    }

    if (!req.user.isAdmin) {
      const allowedSelfFields = ["name", "phone", "address"];
      const hasRestrictedField = Object.keys(updateData).some(
        (field) => !allowedSelfFields.includes(field)
      );

      if (hasRestrictedField) {
        return res.status(403).json({
          success: false,
          message: "You can only update your basic profile details",
        });
      }
    }

    const user = await User.findByIdAndUpdate(targetUserId, updateData, {
      new: true,
    }).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res
      .status(200)
      .json({ success: true, message: "Profile updated", data: user });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Apply for doctor account
const applyDoctorController = async (req, res) => {
  try {
    const existingDoctor = await Doctor.findOne({ userId: req.user.id });
    if (existingDoctor) {
      return res.status(400).json({
        success: false,
        message: "You have already applied for a doctor account",
      });
    }

    const newDoctor = new Doctor({ ...req.body, userId: req.user.id });
    await newDoctor.save();

    // Notify all admins
    const adminUsers = await User.find({ isAdmin: true });
    const notification = {
      type: "apply-doctor-request",
      message: `${req.body.firstName} ${req.body.lastName} has applied for a doctor account`,
      data: { doctorId: newDoctor._id, name: `${req.body.firstName} ${req.body.lastName}`, onClickPath: "/admin/doctors" },
      createdAt: Date.now(),
    };

    for (const admin of adminUsers) {
      admin.notifications.push(notification);
      await admin.save();
    }

    res.status(201).json({
      success: true,
      message: "Doctor account application submitted successfully",
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Get all doctors (approved)
const getAllDoctorsController = async (req, res) => {
  try {
    const doctors = await Doctor.find({ status: "approved" });
    res.status(200).json({ success: true, data: doctors });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Book appointment
const bookAppointmentController = async (req, res) => {
  try {
    const { doctorId, date, time, doctorInfo, userInfo } = req.body;

    // Check if slot already booked
    const existingAppointment = await Appointment.findOne({
      doctorId,
      date,
      time,
      status: { $ne: "rejected" },
    });

    if (existingAppointment) {
      return res.status(400).json({
        success: false,
        message: "This slot is already booked. Please choose another time.",
      });
    }

    const appointment = new Appointment({
      userId: req.user.id,
      doctorId,
      date,
      time,
      doctorInfo,
      userInfo,
    });

    await appointment.save();

    // Notify the doctor
    const doctor = await Doctor.findById(doctorId);
    const doctorUser = await User.findById(doctor.userId);
    doctorUser.notifications.push({
      type: "new-appointment-request",
      message: `A new appointment request from ${req.user.name || userInfo.name}`,
      data: { appointmentId: appointment._id, onClickPath: "/doctor/appointments" },
      createdAt: Date.now(),
    });
    await doctorUser.save();

    res
      .status(201)
      .json({ success: true, message: "Appointment booked successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Get user appointments
const getUserAppointmentsController = async (req, res) => {
  try {
    const appointments = await Appointment.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });
    res.status(200).json({ success: true, data: appointments });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Mark all notifications as read
const markAllNotificationsController = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    user.seenNotifications.push(...user.notifications);
    user.notifications = [];
    await user.save();
    res
      .status(200)
      .json({ success: true, message: "All notifications marked as read" });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Delete all seen notifications
const deleteAllNotificationsController = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    user.seenNotifications = [];
    user.notifications = [];
    await user.save();
    res
      .status(200)
      .json({ success: true, message: "All notifications deleted" });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

module.exports = {
  getUserController,
  updateProfileController,
  applyDoctorController,
  getAllDoctorsController,
  bookAppointmentController,
  getUserAppointmentsController,
  markAllNotificationsController,
  deleteAllNotificationsController,
};
