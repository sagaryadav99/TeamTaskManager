import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { MembersTable } from "@/components/membersTable";
import { UsersTable } from "@/components/usersTable";
import { TasksAssigned } from "@/components/tasksassigned";
import type { Project, Tasks, Users } from "@/interfaces/projectinterface";

export function ProjectPage() {
  const { id } = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [users, setUsers] = useState<Users[]>([]);
  const [tasks, setTasks] = useState<Tasks[]>([]);
  async function load() {
    try {
      const token = localStorage.getItem("token");
      const result = await axios.get(
        `http://localhost:3000/api/project/${id}`,
        {
          headers: { Authorization: token },
        },
      );
      console.log(result.data);
      setProject(result.data.project);
      setUsers(result.data.users);
      setTasks(result.data.tasks);
    } catch (e) {
      console.log(e);
    }
  }
  useEffect(() => {
    async function dummy() {
      load();
    }
    dummy();
  }, [id]);

  if (!project) return <div>You are not authorized</div>;

  return (
    <div>
      <div>
        <h1>{project.projectTitle}</h1>
      </div>
      <div className="flex justify-around items-center gap-2">
        <MembersTable members={project.members} load={load} />
        <UsersTable users={users} load={load} />
      </div>
      <TasksAssigned tasks={tasks} load={load} />
    </div>
  );
}
