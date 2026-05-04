import { Schema, model } from "mongoose";
const taskSchema = new Schema({
  title: { type: String },
  description: { type: String },
  dueDate: { type: Date },
  projectid: { type: Schema.Types.ObjectId, ref: "Project" },
  assignedBy: { type: Schema.Types.ObjectId, ref: "User" },
  assignedTo: { type: Schema.Types.ObjectId, ref: "User" },
  status: {
    type: String,
    enum: ["todo", "in progress", "done"],
    default: "todo",
  },
});
export const Task = model("Task", taskSchema);
