import Router, { Response, Request } from "express";
import { authmiddleware } from "./middlewares/usermiddleware";
import { User } from "./models/users";
import { Project } from "./models/projects";
export const dashboardrouter = Router();

dashboardrouter.get(
  "/",
  authmiddleware,
  async function (req: Request, res: Response) {
    const id = req.userid;
    const projects = await Project.find({ createdBy: id });
    if (!projects || projects.length === 0) {
      res.json({ message: "no projects found" });
      return;
    }
    res.json({ message: "projects found", "total projects": projects.length });
  },
);
