export interface Project {
  projectTitle: string;
  members: { userId: { username: string; _id: string }; role: string }[];
}
export interface Users {
  username: string;
  _id: string;
}
export type Status = "todo" | "done" | "in progress";
export interface Tasks {
  _id: string;
  title: string;
  description: string;
  assignedBy: Users;
  assignedTo: Users;
  projectid: Project;
  status: Status;
}
