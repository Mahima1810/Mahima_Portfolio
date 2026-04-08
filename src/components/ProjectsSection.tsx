import { projects, type Project } from "@/projects";

const ProjectsSection = () => {
  const visibleProjects = projects.filter((p) => Boolean(p.github) && Boolean(p.live));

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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((proj: Project, i: number) => (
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
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
