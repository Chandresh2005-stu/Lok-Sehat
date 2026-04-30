import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  patientId: { type: String },
  doctorId: { type: String },

  name: { type: String, required: true },
  contact: { type: String, required: true },
  department: { type: String, required: true },
  date: { type: String, required: true },
  session: { type: String },
  notes: { type: String },

  status: {
    type: String,
    enum: ["pending", "confirmed", "rejected", "completed", "cancelled"],
    default: "pending"
  }
}, { timestamps: true }); // 🔥 important

export default mongoose.model("Appointment", appointmentSchema);