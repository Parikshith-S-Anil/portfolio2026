import { ProjectCard } from "@/components/sub/project-card";

interface ProjectItem {
  title: string;
  category: string;
  description: string;
  link: string;
  image: string;
}

interface ProjectsProps {
  projects: ProjectItem[];
}

export const Projects = ({ projects }: ProjectsProps) => {
  if (!projects || projects.length === 0) return null;

  // Group projects
  const aiAssisted = projects.filter((p) => p.category === "AI-Assisted Projects");
  const internship = projects.filter((p) => p.category === "Internship Projects");
  const academic = projects.filter((p) => p.category === "Academic Projects");
  const general = projects.filter((p) => p.category === "General Projects");

  const renderCategoryGrid = (title: string, items: ProjectItem[], glowColor: string) => {
    if (items.length === 0) return null;
    return (
      <div className="w-full flex flex-col gap-6 mb-16 z-30">
        <h2 className={`text-2xl font-bold tracking-wide border-l-4 pl-3 ${glowColor} mb-6`}>
          {title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((project) => (
            <ProjectCard
              key={project.title}
              src={project.image}
              title={project.title}
              description={project.description}
              link={project.link}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <section
      id="projects"
      className="flex flex-col items-center justify-center py-20 relative z-30 px-4 md:px-10 max-w-6xl mx-auto"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-12 text-center">
        My Projects
      </h1>

      {renderCategoryGrid("AI-Assisted Projects", aiAssisted, "border-cyan-400 text-cyan-300")}
      {renderCategoryGrid("Internship Projects", internship, "border-purple-400 text-purple-300")}
      {renderCategoryGrid("Academic Projects", academic, "border-indigo-400 text-indigo-300")}
      {renderCategoryGrid("General Projects", general, "border-emerald-400 text-emerald-300")}
    </section>
  );
};


