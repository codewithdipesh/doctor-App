const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const User = require("./models/userModel");

// Load env vars
dotenv.config();

const app = express();

const ensureDefaultAdmin = async () => {
  try {
    // Only auto-create default admin when explicitly enabled
    if (process.env.AUTO_CREATE_ADMIN !== "true") {
      console.log("AUTO_CREATE_ADMIN not enabled; skipping default admin creation.");
      return;
    }

    const adminEmail = process.env.ADMIN_EMAIL || "admin@doctorapp.com";
    const adminPassword = process.env.ADMIN_PASSWORD || "admin123456";

    let adminUser = await User.findOne({ email: adminEmail });
    if (!adminUser) {
      adminUser = await User.findOne({ isAdmin: true });
    }

    if (!adminUser) {
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      await User.create({
        name: "Super Admin",
        email: adminEmail,
        password: hashedPassword,
        isAdmin: true,
        isDoctor: false,
      });
      console.log(`Default admin created: ${adminEmail}`);
      return;
    }

    const updates = { isAdmin: true };
    if (!adminUser.name) {
      updates.name = "Super Admin";
    }

    if (!adminUser.password.startsWith("$2")) {
      updates.password = await bcrypt.hash(adminPassword, 10);
    }

    await User.findByIdAndUpdate(adminUser._id, updates);
    console.log(`Admin ready: ${adminUser.email}`);
  } catch (error) {
    console.error("Admin bootstrap error:", error.message);
  }
};

// Middlewares
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// Routes
app.use("/api/v1/auth", require("./routes/authRoutes"));
app.use("/api/v1/user", require("./routes/userRoutes"));
app.use("/api/v1/admin", require("./routes/adminRoutes"));
app.use("/api/v1/doctor", require("./routes/doctorRoutes"));

// Health check
app.get("/", (req, res) => {
  res.send("Doctor App API is running...");
});

const PORT = process.env.PORT || 8080;

const startServer = async () => {
  await connectDB();
  await ensureDefaultAdmin();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
