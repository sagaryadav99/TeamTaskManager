import type { Project, Tasks } from "@/interfaces/projectinterface";

export function Stats({
  projects,
  tasks,
}: {
  projects: Project[];
  tasks: Tasks[];
}) {
  return (
    <div className="grid grid-cols-3 gap-3 mb-8">
      {[
        { label: "Total projects", value: projects.length },
        { label: "Tasks assigned", value: tasks.length },
        {
          label: "Completed",
          value: tasks.filter((t) => t.status === "done").length,
        },
      ].map((stat) => (
        <div
          key={stat.label}
          className="bg-muted border border-emerald-800 rounded-lg p-4"
        >
          <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
          <p className="text-2xl font-medium">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
