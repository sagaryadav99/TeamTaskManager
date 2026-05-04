import Router from "express";
import { authmiddleware } from "./middlewares/usermiddleware";
import { Project } from "./models/projects";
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

projectrouter.post("/add", authmiddleware, async function (req, res) {
  const id = req.userid;
  const { members, projectid } = req.body;
  const project = await Project.findById(projectid);
  if (!project) {
    res.json({ message: "no project found" });
    return;
  }
  if (project.createdBy !== id) {
    res.json({ message: "you are not authorised" });
    return;
  }
  for (let i = 0; i < members.length; i++) {
    project.members.push(members[i]);
  }
  await project.save();
  res.json({ message: "added successfully" });
});
