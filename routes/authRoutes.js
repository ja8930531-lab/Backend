const express = require("express");

const router = express.Router();


// ========================================
// CONTROLLERS
// ========================================

const {
  signup,
  signin,
  getMe,
  logout,
} = require("../controllers/authController");


// ========================================
// VALIDATORS
// ========================================

const {
  validateSignup,
  validateSignin,
} = require("../validators/authValidators");


// ========================================
// MIDDLEWARE
// ========================================

const handleValidationErrors = require("../middleware/handleValidationErrors");
const authenticate = require("../middleware/authenticate");


// ========================================
// SIGN UP
// ========================================

router.post(
  "/auth/signup",
  validateSignup,
  handleValidationErrors,
  signup
);


// ========================================
// SIGN IN
// ========================================

router.post(
  "/auth/signin",
  validateSignin,
  handleValidationErrors,
  signin
);


// ========================================
// GET CURRENT USER
// ========================================

router.get(
  "/auth/me",
  authenticate,
  getMe
);


// ========================================
// LOGOUT
// ========================================

router.post(
  "/auth/logout",
  logout
);


module.exports = router;