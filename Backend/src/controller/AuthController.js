import {User} from '../models/AuthModel.js';
import jwt from 'jsonwebtoken';

export const UserRegister = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // 1. Check all required fields
    if (!name || !email || !password || !role) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // // 2. Validate mobile format (optional, but helpful)
    // const mobileRegex = /^[6-9]\d{9}$/;
    // if (!mobileRegex.test(mobileno)) {
    //   return res.status(400).json({ success: false, message: "Invalid mobile number format" });
    // }

    // 3. Check if user already exists
    const UserExist = await User.findOne({ email });
    if (UserExist) {
      return res.status(400).json({
        success: false,
        message: 'User already registered. Please login.'
      });
    }

    // 4. Create new user
    const NewUser = new User({
      name,
      email,
      password,
      role: role.toLowerCase(),  // important: convert to lowercase to match enum
      // mobileno,
    });

    const SavedUser = await NewUser.save();

    return res.status(201).json({
      success: true,
      message: "User Registered Successfully",
      userId: SavedUser._id
    });

  } catch (error) {
    console.error("Error Registering User:", error.message);
    res.status(500).json({
      success: false,
      error: error.message || "Internal Server Error",
    });
  }
};


export const UserLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("Login attempt:", email, password); // debug log

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and Password are required',
      });
    }

    const user = await User.findOne({ email });
    console.log("User found:", user);  // debug log

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User Not Found',
      });
    }

    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        message: 'Invalid Password',
      });
    }

    // if (user.role !== 'admin') {
    //   return res.status(403).json({
    //     success: false,
    //     message: 'Access Denied: Only Admins are allowed',
    //   });
    // }

    const token = jwt.sign(
      {
        UserId: user._id,
        role: user.role,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    return res.status(200).json({
      success: true,
      message: 'Admin Login Successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Login Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server Error',
    });
  }
};
