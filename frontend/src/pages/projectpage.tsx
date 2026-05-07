import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { MembersTable } from "@/components/membersTable";
import { UsersTable } from "@/components/usersTable";
import { TasksAssigned } from "@/components/tasksassigned";
import type { Project, Tasks, Users } from "@/interfaces/projectinterface";
import { SpinnerButton } from "@/components/loading";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
export function ProjectPage() {
  const { id } = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [users, setUsers] = useState<Users[]>([]);
  const [tasks, setTasks] = useState<Tasks[]>([]);
  const [loading, setLoading] = useState(false);
  async function load() {
    try {
      const token = localStorage.getItem("token");
      setLoading(true);
      const result = await axios.get(`${BACKEND_URL}/api/project/${id}`, {
        headers: { Authorization: token },
      });

      console.log(result.data);
      setProject(result.data.project);
      setUsers(result.data.users);
      setTasks(result.data.tasks);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    async function dummy() {
      load();
    }
    dummy();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <SpinnerButton />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        You are not authorized
      </div>
    );
  }

  return (
    <div className="max-w-[95%] mx-auto">
      <div className="text-3xl font-bold my-2">
        <span className="text-emerald-600">Project-</span>
        {project.projectTitle}
      </div>

      <div className="flex justify-around items-start gap-2">
        <div className="basis-7/10 flex flex-col gap-4">
          <MembersTable members={project.members} load={load} />
          <TasksAssigned tasks={tasks} load={load} />
        </div>

        <div className="basis-3/10">
          <UsersTable users={users} load={load} />
        </div>
      </div>
    </div>
  );
}
