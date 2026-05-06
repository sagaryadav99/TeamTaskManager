import { ProjectForm } from "@/components/dialog";
import { ProjectsList } from "@/components/projectslist";
import { TasksList } from "@/components/taskslist";
import axios from "axios";
import { useEffect, useState } from "react";

export function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  async function fetchProjects() {
    try {
      const token = localStorage.getItem("token");
      const result = await axios.get("http://localhost:3000/api/dashboard", {
        headers: { Authorization: token },
      });
      setProjects(result.data.projects);
      setTasks(result.data.tasks);
      console.log(tasks);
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
    <div className="h-screen w-full px-16 py-2">
      <div className="flex gap-10 items-center">
        <div className="text-5xl">Dashboard</div>
        <ProjectForm onProjectCreated={fetchProjects} />
      </div>
      <ProjectsList projectsArr={projects} />
      <TasksList tasks={tasks} fethcprojects={fetchProjects} taskview={true} />
    </div>
  );
}
