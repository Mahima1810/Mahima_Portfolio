import { ChevronDown } from "lucide-react";

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-glow-secondary/10 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />

      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5">
          <span className="text-primary text-sm font-medium">AI / ML Engineer & Developer</span>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          Hi, I'm{" "}
          <span className="text-gradient">Mahima Kopalle</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          I build intelligent ML systems, LLM pipelines, and scalable software that solve real-world problems.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollTo("projects")}
            className="px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:shadow-[0_0_30px_hsl(174_72%_56%/0.4)] transition-all duration-300 hover:scale-105"
          >
            View Projects
          </button>
          <button
            onClick={() => scrollTo("about")}
            className="px-8 py-3.5 rounded-lg border border-border text-foreground font-semibold hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 hover:scale-105"
          >
            Learn More
          </button>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={() => scrollTo("projects")}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer group"
        >
          <span className="text-xs tracking-widest uppercase">Explore Projects</span>
          <ChevronDown className="w-5 h-5 animate-bounce-subtle" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
