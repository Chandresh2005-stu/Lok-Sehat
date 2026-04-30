import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

// ================= AUTH (REGISTER + LOGIN) =================
router.post("/auth", async (req, res) => {
  try {
    const { name, email, phone, password, role } = req.body;

    let user = await User.findOne({ email });

    if (!user) {
      const hashedPassword = await bcrypt.hash(password, 10);

      user = new User({
        name,
        email,
        phone,
        password: hashedPassword,
        role: role || "patient",
        isProfileComplete: false // 🔥 IMPORTANT
      });

      await user.save();
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, "jwt_secret_key", {
      expiresIn: "1h",
    });

    res.json({
      message: "✅ Registered & Logged in",
      token,
      user: {
        _id: user._id, // 🔥 FIXED (important)
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        isProfileComplete: user.isProfileComplete // 🔥 IMPORTANT
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ================= LOGIN =================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, "jwt_secret_key", {
      expiresIn: "1h",
    });

    res.json({
      message: "✅ Login successful",
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        isProfileComplete: user.isProfileComplete // 🔥 IMPORTANT
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ================= UPDATE DOCTOR PROFILE =================
router.post("/update-doctor-profile", async (req, res) => {
  try {
    const { userId, specialization, experience, hospital, fees } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        specialization,
        experience,
        hospital,
        fees,
        isProfileComplete: true // 🔥 CRITICAL
      },
      { new: true }
    );

    res.json({
      message: "✅ Profile updated",
      user: updatedUser
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating profile" });
  }
});

// ================= GET DOCTORS =================
router.get("/doctors", async (req, res) => {
  try {
    const { specialization } = req.query;

    let query = {
      role: "doctor",
      isProfileComplete: true,
    };

    // filter by specialization if provided
    if (specialization) {
      query.specialization = specialization;
    }

    const doctors = await User.find(query).select("-password");

    res.json(doctors);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching doctors" });
  }
});

export default router;