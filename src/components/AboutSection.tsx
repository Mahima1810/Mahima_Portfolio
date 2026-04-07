import { Github, Linkedin, Mail } from "lucide-react";

const skillGroups = [
  { label: "Languages", items: ["Python", "C++", "Java", "SQL"] },
  { label: "ML / AI", items: ["ML/DL", "NLP", "Transformers", "LoRA"] },
  { label: "Frameworks", items: ["FastAPI", "Flask"] },
  { label: "Tools", items: ["Docker", "Git", "Linux"] },
];

const socials = [
  { icon: Github, href: "https://github.com/mahimakopalle", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/mahimakopalle", label: "LinkedIn" },
  { icon: Mail, href: "mailto:mahimakopalle@gmail.com", label: "Email" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Bio */}
          <div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              I'm an AI/ML engineer passionate about building intelligent systems that make a real impact.
              From designing LLM pipelines and fine-tuning transformers to architecting scalable backend systems,
              I love turning complex problems into elegant solutions.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              My work spans machine learning research, full-stack development, and IoT — always with a focus on
              practical, deployable solutions.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-11 h-11 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
                >
                  <s.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-6">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <h4 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider">
                  {group.label}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm rounded-lg border border-border bg-secondary/50 text-secondary-foreground hover:border-primary/40 hover:bg-primary/5 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
