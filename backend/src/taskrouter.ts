import Router from "express";
import { authmiddleware } from "./middlewares/usermiddleware";
import { Task } from "./models/tasks";
import mongoose from "mongoose";
export const taskrouter = Router();
taskrouter.post("/addtask", authmiddleware, async function (req, res) {
  try {
    const id = req.userid;
    const { projectid, memberid, tasktitle, taskdescription, status } =
      req.body;
    const task = await Task.create({
      title: tasktitle,
      description: taskdescription,
      projectid,
      assignedBy: id,
      assignedTo: memberid,
      status,
    });
    res.status(200).json({ message: "task created successfully" });
  } catch (e) {
    console.log(e);
  }
});
taskrouter.patch("/updatetask/:id", authmiddleware, async function (req, res) {
  try {
    const taskid = req.params;
    const { status } = req.body;
    if (typeof taskid.id != "string") {
      return;
    }
    await Task.findByIdAndUpdate(new mongoose.Types.ObjectId(taskid.id), {
      status,
    });
    res.json({ message: "status updated successfully" });
  } catch (e) {
    console.log(e);
  }
});
taskrouter.delete("/deletetask/:id", authmiddleware, async function (req, res) {
  try {
    const taskid = req.params;
    if (typeof taskid.id != "string") {
      return;
    }
    await Task.findByIdAndDelete(new mongoose.Types.ObjectId(taskid.id));
    res.json({ message: "deleted successfully" });
  } catch (e) {
    console.log(e);
  }
});
