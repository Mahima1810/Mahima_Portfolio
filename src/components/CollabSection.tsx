import { Sparkles } from "lucide-react";

const CollabSection = () => {
  return (
    <section id="collab" className="py-24 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm font-medium">Open to Collaborate</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold mb-6">
            Let's Build Something{" "}
            <span className="text-gradient">Together</span>
          </h2>

          <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
            I'm always excited to collaborate on innovative ML projects, AI-powered applications,
            open-source tools, and scalable software systems. Whether it's research, a startup idea,
            or an open-source contribution — let's create something meaningful.
          </p>

          <a
            href="mailto:mahimakopalle@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:shadow-[0_0_30px_hsl(174_72%_56%/0.4)] transition-all duration-300 hover:scale-105"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default CollabSection;
