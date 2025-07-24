import ProjectsTopLeft from "./ProjectsTopLeft";
import ProjectsTopMiddle from "./ProjectsTopMiddle";
import ProjectsTopRight from "./ProjectsTopRight";

const ProjectsTop = () => {
  return (
    <div className="flex lg:flex-row sm:flex-col gap-4 items-center justify-center">
      <ProjectsTopLeft />
      <ProjectsTopMiddle />
      <ProjectsTopRight />
    </div>
  );
};

export default ProjectsTop;