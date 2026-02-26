const express = require("express");
const router = express.Router();
const { registerController, loginController } = require("../controllers/authController");

// POST /api/v1/auth/register
router.post("/register", registerController);

// POST /api/v1/auth/login
router.post("/login", loginController);

module.exports = router;
