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

    // Never return the password
    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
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

    // Generic error if email doesn't exist
    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    // Compare submitted password with stored hash
    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    // Generic error if password is incorrect
    if (!passwordMatch) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    // Successful sign in
    // Never return the password
    res.status(200).json({
      message: "Sign in successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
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