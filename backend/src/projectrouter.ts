import Router from "express";
import { authmiddleware } from "./middlewares/usermiddleware";
import { Project } from "./models/projects";
import { User } from "./models/users";
import { Task } from "./models/tasks";
import mongoose from "mongoose";
export const projectrouter = Router();
projectrouter.post("/", authmiddleware, async function (req, res) {
  const id = req.userid;
  const { title, description } = req.body;
  const project = new Project({
    createdBy: id,
    projectTitle: title,
    description: description,
    members: [{ userId: id, role: "admin" }],
  });
  await project.save();
  res.json({ message: "project initialised successfully" });
});
projectrouter.get("/:id", authmiddleware, async function (req, res) {
  const id = req.userid;
  const projectid = req.params;
  const project = await Project.findById(projectid.id).populate({
    path: "members",
    populate: {
      path: "userId",
      select: "username",
    },
  });
  if (!project || project?.createdBy?.toString() !== id) {
    res.status(401).json({ message: "not authorized" });
    return;
  }
  const memberIds = project.members.map((m) => m.userId);
  const users = await User.find({ _id: { $nin: memberIds } }, "username");
  if (typeof projectid.id != "string") {
    return;
  }
  const pid = new mongoose.Types.ObjectId(projectid.id);
  const tasks = await Task.find({ projectid: pid })
    .populate("assignedBy")
    .populate("assignedTo")
    .populate("projectid");

  res.status(200).json({ project, users, tasks });
});
projectrouter.post("/addmember", authmiddleware, async function (req, res) {
  const id = req.userid;
  const { member, projectid } = req.body;
  console.log(member, projectid);
  const project = await Project.findById(projectid);
  if (!project) {
    res.status(404).json({ message: "no project found" });
    return;
  }
  if (project?.createdBy?.toString() !== id) {
    res.status(401).json({ message: "you are not authorised" });
    return;
  }
  await Project.findByIdAndUpdate(projectid, {
    $push: { members: member },
  });
  res.json({ message: "added successfully" });
});
projectrouter.delete(
  "/deletemember/:projectid/:userid",
  authmiddleware,
  async function (req, res) {
    const id = req.userid;
    const { projectid, userid } = req.params;
    const project = await Project.findById(projectid);
    if (!project) {
      res.status(404).json({ message: "no project found" });
      return;
    }
    if (project?.createdBy?.toString() !== id) {
      res.status(401).json({ message: "you are not authorised" });
      return;
    }
    if (project?.createdBy?.toString() === userid) {
      res.status(401).json({ message: "cannot delete owner of the project" });
      return;
    }
    await Project.findByIdAndUpdate(projectid, {
      $pull: { members: { userId: userid } },
    });
    res.json({ message: "removed successfully" });
  },
);
