import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    email: { type: String, required: true, unique: true },

    phone: { type: String, required: true },

    password: { type: String, required: true },

    // 🔥 Role (doctor / patient)
    role: {
      type: String,
      enum: ["patient", "doctor"],
      default: "patient",
    },

    // 🔥 NEW: Check if doctor completed profile
    isProfileComplete: {
      type: Boolean,
      default: false,
    },

    // 🔥 Doctor Details (optional for patients)
    specialization: { type: String },
    experience: { type: Number },
    hospital: { type: String },
    fees: { type: Number },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;