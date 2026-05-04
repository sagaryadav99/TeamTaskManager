import { Schema, model } from "mongoose";
const projectSchema = new Schema({
  createdBy: { type: Schema.Types.ObjectId, ref: "User" },
  projectTitle: { type: String, required: true, unique: true },
  members: [
    {
      userId: { type: Schema.Types.ObjectId, ref: "User" },
      role: { type: String, enum: ["member", "admin"], default: "member" },
    },
  ],
  description: { type: String },
});
export const Project = model("Project", projectSchema);
