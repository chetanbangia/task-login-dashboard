import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: String,
  assignedTo: String,
  status: String,
  dueDate: Date
}, { timestamps: true });

export default mongoose.models.Task || mongoose.model("Task", taskSchema);