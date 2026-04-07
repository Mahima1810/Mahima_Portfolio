import { useState } from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import projectData, { type Project } from "@/data/projects";

type View =
  | { level: "categories" }
  | { level: "subcategories"; category: string }
  | { level: "projects"; category: string; subcategory: string };

const ProjectsSection = () => {
  const [view, setView] = useState<View>({ level: "categories" });

  const categories = Object.keys(projectData);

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
              const data = projectData[cat];
              const subCount = Object.keys(data.subcategories).length;
              const projCount = Object.values(data.subcategories).flat().length;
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
            {Object.keys(projectData[view.category].subcategories).map((sub, i) => {
              const projects = projectData[view.category].subcategories[sub];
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
                  <p className="text-sm text-muted-foreground">{projects.length} project{projects.length !== 1 ? "s" : ""}</p>
                </button>
              );
            })}
          </div>
        )}

        {/* Projects */}
        {view.level === "projects" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectData[view.category].subcategories[view.subcategory].map((proj: Project, i: number) => (
              <div
                key={proj.title}
                className="glass rounded-xl p-8 flex flex-col hover:border-primary/30 hover:shadow-[0_0_30px_hsl(var(--primary)/0.08)] hover:-translate-y-1 transition-all duration-500 opacity-0 animate-fade-in"
                style={{ animationDelay: `${i * 100}ms`, animationFillMode: "forwards" }}
              >
                <h3 className="font-display text-lg font-semibold text-foreground mb-3">{proj.title}</h3>
                <p className="text-sm text-muted-foreground mb-6 flex-1 leading-relaxed">{proj.description}</p>
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all duration-300 group/link"
                >
                  Open Project
                  <ExternalLink className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
