export interface Project {
  projectTitle: string;
  members: { userId: { username: string; _id: string }; role: string }[];
}
export interface Users {
  username: string;
  _id: string;
}
export interface Tasks {
  _id: string;
  title: string;
  description: string;
  assignedBy: Users;
  assignedTo: Users;
  status: string;
}
