const bcrypt = require("bcrypt");
const User = require("../models/User");


// ========================================
// SIGN UP
// ========================================

const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if email already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "Email is already registered",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // Remove password before sending response
    const userResponse = {
      id: user._id,
      name: user.name,
      email: user.email,
    };

    res.status(201).json({
      message: "User registered successfully",
      user: userResponse,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};


// ========================================
// SIGN IN
// ========================================

const signin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Compare password with stored hash
    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    // Don't return password
    const userResponse = {
      id: user._id,
      name: user.name,
      email: user.email,
    };

    res.status(200).json({
      message: "Sign in successful",
      user: userResponse,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};


module.exports = {
  signup,
  signin,
};