import { ProjectCard } from "./projectcard";

export function ProjectsList({
  projectsArr,
}: {
  projectsArr: { _id: string; projectTitle: string; description: string }[];
}) {
  return (
    <div>
      <div className="text-lg">Your Projects</div>
      <div className="flex gap-2 justify-start items-center flex-wrap">
        {projectsArr.length > 0 ? (
          projectsArr.map((x) => {
            return (
              <ProjectCard
                key={x._id}
                id={x._id}
                title={x.projectTitle}
                description={x.description}
              />
            );
          })
        ) : (
          <div>no projects</div>
        )}
      </div>
    </div>
  );
}
