import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

mongoose
  .connect(process.env.MONGO_URI, { dbName: process.env.DB_NAME })
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Failed to connect to MongoDB", err));

const Student = mongoose.model(
  "Student",
  new mongoose.Schema({
  name: String,
  rollNo: String,
  course: String,
  age: Number,
  })
);

// Create
app.post("/api/v1/students", async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ message: "Student created successfully", data: student });
  } catch (err) {
    res.status(500).json({ message: "Failed to create student", error: err.message });
  }
});

// Read all
app.get("/api/v1/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.json({ message: "Students retrieved successfully", data: students });
  } catch (err) {
    res.status(500).json({ message: "Failed to retrieve students", error: err.message });
  }
});

// Read by id
app.get("/api/v1/students/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json({ message: "Student retrieved successfully", data: student });
  } catch (err) {
    res.status(500).json({ message: "Failed to retrieve student", error: err.message });
  }
});

// Update by id
app.put("/api/v1/students/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json({ message: "Student updated successfully", data: student });
  } catch (err) {
    res.status(500).json({ message: "Failed to update student", error: err.message });
  }
});

// Delete by id
app.delete("/api/v1/students/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json({ message: "Student deleted successfully", data: student });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete student", error: err.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server is running at http://localhost:${port}`));
