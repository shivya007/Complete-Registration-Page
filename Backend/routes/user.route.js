const express = require('express');
const { registerUser, loginUser, userDashboard } = require('../controllers/user.controller');
const { protect } = require('../Middlewares/authMiddleware.js');
const router = express.Router();


router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/dashboard", protect, userDashboard);

module.exports = router;
