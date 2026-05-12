const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Appointment = require("./models/Appointment");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));


// CREATE APPOINTMENT
app.post("/api/appointments", async (req, res) => {
    try {
        const appointment = new Appointment(req.body);
        await appointment.save();

        res.status(201).json({
            success: true,
            message: "Appointment Booked",
            appointment
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// GET ALL APPOINTMENTS
app.get("/api/appointments", async (req, res) => {
    try {
        const appointments = await Appointment.find();

        res.json(appointments);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});