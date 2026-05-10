import express from "express";
import Appointment from "../models/Appointment.js";

const router = express.Router();


// ✅ GET all appointments (optionally filter by doctor)
router.get("/", async (req, res) => {
  try {
    const { doctorId } = req.query;

    const filter = doctorId ? { doctorId } : {};
    const appointments = await Appointment.find(filter);

    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ✅ GET confirmed appointments (patient side)
router.get("/confirmed", async (req, res) => {
  try {
    const appointments = await Appointment.find({ status: "confirmed" });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get("/patient/:patientId", async (req, res) => {
  try {
    const appointments = await Appointment.find({
      patientId: req.params.patientId
    }).sort({ createdAt: -1 });

    res.json(appointments);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ✅ POST new appointment (with slot validation)
router.post("/", async (req, res) => {
  try {
    const { doctorId, date, session } = req.body;

    // 🔥 Slot conflict check
    const existing = await Appointment.findOne({
      doctorId,
      date,
      session,
      status: { $in: ["pending", "confirmed"] }
    });

    if (existing) {
      return res.status(400).json({
        message: "Slot already booked for this doctor"
      });
    }

    const newAppointment = new Appointment(req.body);
    await newAppointment.save();

    res.status(201).json(newAppointment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// ✅ CONFIRM appointment
router.put("/:id/confirm", async (req, res) => {
  try {
    const { session } = req.body;

    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      {
        status: "confirmed",
        session: session,
      },
      { new: true }
    );

    res.json(updated);

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// REJECT appointment
router.put("/:id/reject", async (req, res) => {
  try {
    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// ✅ COMPLETE appointment
router.put("/:id/complete", async (req, res) => {
  try {
    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: "completed" },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// 🚫 CANCEL appointment (patient)
router.put("/:id/cancel", async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    if (appointment.status === "completed") {
      return res.status(400).json({
        message: "Cannot cancel completed appointment"
      });
    }

    appointment.status = "cancelled";
    await appointment.save();

    res.json(appointment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


export default router;