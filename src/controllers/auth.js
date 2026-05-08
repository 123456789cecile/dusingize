import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../database/models/user.js";

// Register
export const Register = async (req, res) => {
  try {
    const { password, ...UserData } = req.body;

    const findUser = await User.findOne({
      where: { email: UserData.email }
    });

    if (findUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const userAccount = await User.create({
      ...UserData,
      password: hashPassword
    });

    res.status(201).json({
      message: "User created successfully",userAccount});

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = await User.findOne({
      where: { email }
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid credentials"
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
        fullName: user.fullName,
        email: user.email,
        phonenumber: user.phonenumber
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" } // ✅ FIXED
    );

    res.status(200).json({
      message: "Login success",
      token
    });

  } catch (error) {
    console.error("LOGIN ERROR:", error); 
    res.status(500).json({ error: error.message });
  }
};