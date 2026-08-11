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
  async (req, res) => {
    try {
      const User = require("../models/User");

      const user = await User.findById(req.user.userId)
        .select("-password");

      if (!user) {
        return res.status(401).json({
          message: "User no longer exists",
        });
      }

      res.status(200).json({
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      });

    } catch (error) {
      res.status(401).json({
        message: "Unable to authenticate user",
      });
    }
  }
);


module.exports = router;