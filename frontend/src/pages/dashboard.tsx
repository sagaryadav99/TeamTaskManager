import { ProjectForm } from "@/components/dialog";
import { ProjectsList } from "@/components/projectslist";
import { Stats } from "@/components/stats";
import { TasksList } from "@/components/taskslist";
import type { Users } from "@/interfaces/projectinterface";
import axios from "axios";
import { useEffect, useState } from "react";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
export function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState<Users | null>(null);
  async function fetchProjects() {
    try {
      const token = localStorage.getItem("token");
      const result = await axios.get(`${BACKEND_URL}/api/dashboard`, {
        headers: { Authorization: token },
      });
      setProjects(result.data.projects);
      setTasks(result.data.tasks);
      setUser(result.data.user);
    } catch (e) {
      console.log(e);
    }
  }
  useEffect(() => {
    async function load() {
      fetchProjects();
    }
    load();
  }, []);
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold font-serif">
            Welcome back,{" "}
            <span className="text-emerald-600">
              {user?.username ? user.username : "username"}
            </span>
          </h1>
        </div>
        <ProjectForm onProjectCreated={fetchProjects} />
      </div>
      <Stats projects={projects} tasks={tasks} />
      <ProjectsList projectsArr={projects} />
      <TasksList tasks={tasks} fethcprojects={fetchProjects} taskview={true} />
    </div>
  );
}
