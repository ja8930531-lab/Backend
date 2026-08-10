const express = require("express");

const router = express.Router();


// ========================================
// CONTROLLERS
// ========================================

const {
  signup,
  signin,
} = require("../controllers/authController");


// ========================================
// VALIDATORS
// ========================================

const {
  validateSignup,
  validateSignin,
} = require("../validators/authValidators");


// ========================================
// VALIDATION MIDDLEWARE
// ========================================

const handleValidationErrors = require("../middleware/handleValidationErrors");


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


module.exports = router;