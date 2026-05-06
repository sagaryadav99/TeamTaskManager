import { ProjectCard } from "./projectcard";

export function ProjectsList({
  projectsArr,
}: {
  projectsArr: {
    _id: string;
    projectTitle: string;
    description: string;
    members: { userId: string; role: string }[];
  }[];
}) {
  return (
    <div>
      <p className="text-lg font-bold uppercase tracking-widest text-white mb-3">
        Projects
      </p>
      <div className="flex gap-3 pb-3 mb-8 justify-start items-center overflow-x-auto">
        {projectsArr.length > 0 ? (
          projectsArr.map((x) => {
            return (
              <ProjectCard
                key={x._id}
                id={x._id}
                title={x.projectTitle}
                description={x.description}
                members={x.members}
              />
            );
          })
        ) : (
          <p className="text-xs font-medium text-muted-foreground ">
            you don't manage any projects
          </p>
        )}
      </div>
    </div>
  );
}
