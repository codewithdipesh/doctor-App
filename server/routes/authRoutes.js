const express = require("express");
const router = express.Router();
const { registerController, loginController } = require("../controllers/authController");
const { registerAdminController } = require("../controllers/authController");

// POST /api/v1/auth/register
router.post("/register", registerController);

// POST /api/v1/auth/register-admin
router.post("/register-admin", registerAdminController);

// POST /api/v1/auth/login
router.post("/login", loginController);

module.exports = router;
