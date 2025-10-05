const User = require("../Models/Mongoosemodels");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

/// Register user
const registerUser = async (req, res) => {
  try {
    const { fullname, email, password, repeatPassword } = req.body;

    if (!fullname || !email || !password || !repeatPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password !== repeatPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const userEmailExists = await User.findOne({ email });
    if (userEmailExists) {
      return res.status(400).json({ message: "Email is already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullname,
      email,
      password: hashedPassword,
      profileImage: null,
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: user._id,
        fullname: user.fullname,
        email: user.email,
      },
    });
  } catch (error) {
    console.error(`Error registering user: ${error}`);
    res.status(500).json({
      success: false,
      message: "Error registering user. Please try again later.",
    });
  }
};

/// Login user
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Email does not exist. Please try again.",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Incorrect password. Please try again.",
      });
    }

    const accessToken = jwt.sign(
      { userId: user._id, fullname: user.fullname, email: user.email },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "60m" }
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      accessToken: accessToken,
      user: {
        id: user._id,
        fullname: user.fullname,
        email: user.email,
        profileImage: user.profileImage ? user.profileImage.imageURL : null,
      },
    });
  } catch (error) {
    console.error(`Error logging in user: ${error}`);
    res.status(500).json({
      success: false,
      message: "An unexpected error occurred. Please try again later.",
    });
  }
};

const changePassword = async (req, res) => {
  try {
    const userId = req.user._id;

    console.log("User ID from token:", req.user._id);
    const { oldPassword, newPassword, repeatNewPassword } = req.body;

    // Check for missing fields
    if (!oldPassword || !newPassword || !repeatNewPassword) {
      return res.status(400).json({
        success: false,
        message: "All password fields are required.",
      });
    }
    // Check if new passwords match
    if (newPassword !== repeatNewPassword) {
      return res.status(400).json({
        success: false,
        message: `New password and repeat password do not match.`,
      });
    }

    // Find the current logged-in user
    const user = await User.findById(userId).select("+password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: `User not found.`,
      });
    }

    // Check if old password matches
    const isPasswordMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isPasswordMatch) {
      return res.status(400).json({
        success: false,
        message: `Old password is incorrect.`,
      });
    }

    // Hash and update password
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);

    await user.save();

    res.status(200).json({
      success: true,
      message: `Password changed successfully.`,
    });
  } catch (error) {
    console.error(`Error updating user password:`, error);
    res.status(500).json({
      success: false,
      message:
        "An unexpected error occurred while updating password. Please try again later.",
    });
  }
};

module.exports = { registerUser, loginUser, changePassword };
