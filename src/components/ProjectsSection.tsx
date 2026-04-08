import { useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { projects as projectsConfig, type Project, type ProjectsConfig } from "@/integrations/projects";
import { isValidProject } from "@/integrations/utils";

type View =
  | { level: "categories" }
  | { level: "subcategories"; category: string }
  | { level: "projects"; category: string; subcategory: string };

const ProjectsSection = () => {
  const [view, setView] = useState<View>({ level: "categories" });

  const projects = useMemo<ProjectsConfig>(() => {
    const filtered: ProjectsConfig = {};

    for (const category of Object.keys(projectsConfig)) {
      const subcategories = projectsConfig[category];
      const filteredSubs: Record<string, Project[]> = {};

      for (const subcategory of Object.keys(subcategories)) {
        const validProjects = subcategories[subcategory].filter(
          (p) => isValidProject(p),
        );

        if (validProjects.length > 0) {
          filteredSubs[subcategory] = validProjects;
        }
      }

      if (Object.keys(filteredSubs).length > 0) {
        filtered[category] = filteredSubs;
      }
    }

    return filtered;
  }, []);

  const categories = Object.keys(projects);

  const goBack = () => {
    if (view.level === "projects") {
      setView({ level: "subcategories", category: view.category });
    } else if (view.level === "subcategories") {
      setView({ level: "categories" });
    }
  };

  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Explore my work across ML, software engineering, data science, and more.
          </p>
        </div>

        {/* Back button */}
        {view.level !== "categories" && (
          <button
            onClick={goBack}
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm">Back</span>
          </button>
        )}

        {/* Breadcrumb */}
        {view.level !== "categories" && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
            <button onClick={() => setView({ level: "categories" })} className="hover:text-primary transition-colors">
              All
            </button>
            {view.level === "subcategories" && (
              <>
                <span>/</span>
                <span className="text-primary">{view.category}</span>
              </>
            )}
            {view.level === "projects" && (
              <>
                <span>/</span>
                <button
                  onClick={() => setView({ level: "subcategories", category: view.category })}
                  className="hover:text-primary transition-colors"
                >
                  {view.category}
                </button>
                <span>/</span>
                <span className="text-primary">{view.subcategory}</span>
              </>
            )}
          </div>
        )}

        {/* Categories */}
        {view.level === "categories" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {categories.map((cat, i) => {
              const subCount = Object.keys(projects[cat]).length;
              const projCount = Object.values(projects[cat]).flat().length;
              return (
                <button
                  key={cat}
                  onClick={() => setView({ level: "subcategories", category: cat })}
                  className="group glass rounded-xl p-8 text-left hover:border-primary/30 hover:shadow-[0_0_30px_hsl(var(--primary)/0.08)] hover:-translate-y-1 transition-all duration-500 cursor-pointer opacity-0 animate-fade-in"
                  style={{ animationDelay: `${i * 100}ms`, animationFillMode: "forwards" }}
                >
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {cat}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {subCount} subcategories · {projCount} projects
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {/* Subcategories */}
        {view.level === "subcategories" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.keys(projects[view.category]).map((sub, i) => {
              const subProjects = projects[view.category][sub];
              return (
                <button
                  key={sub}
                  onClick={() => setView({ level: "projects", category: view.category, subcategory: sub })}
                  className="group glass rounded-xl p-8 text-left hover:border-primary/30 hover:shadow-[0_0_30px_hsl(var(--primary)/0.08)] hover:-translate-y-1 transition-all duration-500 cursor-pointer opacity-0 animate-fade-in"
                  style={{ animationDelay: `${i * 100}ms`, animationFillMode: "forwards" }}
                >
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {sub}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {subProjects.length} project{subProjects.length !== 1 ? "s" : ""}
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {/* Projects */}
        {view.level === "projects" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects[view.category][view.subcategory].map((proj: Project, i: number) => {
              if (!isValidProject(proj)) return null;

              return (
              <div
                key={proj.title}
                className="glass rounded-xl p-8 flex flex-col hover:border-primary/30 hover:shadow-[0_0_30px_hsl(var(--primary)/0.08)] hover:-translate-y-1 transition-all duration-500 opacity-0 animate-fade-in"
                style={{ animationDelay: `${i * 100}ms`, animationFillMode: "forwards" }}
              >
                <h3 className="font-display text-lg font-semibold text-foreground mb-3">{proj.title}</h3>
                <p className="text-sm text-muted-foreground mb-6 flex-1 leading-relaxed">{proj.description}</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={proj.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold bg-primary/15 text-primary border border-primary/25 hover:bg-primary/20 transition-colors"
                  >
                    Live Demo
                  </a>
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold bg-white/5 text-foreground border border-white/10 hover:bg-white/8 transition-colors"
                  >
                    GitHub
                  </a>
                </div>
              </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
