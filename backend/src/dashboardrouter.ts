import Router, { Response, Request } from "express";
import { authmiddleware } from "./middlewares/usermiddleware";
import { User } from "./models/users";
import { Project } from "./models/projects";
import { Task } from "./models/tasks";
export const dashboardrouter = Router();

dashboardrouter.get(
  "/",
  authmiddleware,
  async function (req: Request, res: Response) {
    const id = req.userid;
    try {
      const projects = await Project.find({ createdBy: id })
        .populate("createdBy")
        .populate("members");
      const tasks = await Task.find({ assignedTo: id })
        .populate("assignedTo")
        .populate("assignedBy")
        .populate("projectid");
      const user = await User.findById(id);
      res.json({ projects, tasks, user });
    } catch (e) {
      console.log(e);
    }
  },
);
