import SectionHeading from "./SectionHeading";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Student Portal Login & Connect",
    desc: "Secure and responsive student portal with authentication, session management, and a clean UI.",
    tech: ["HTML", "CSS", "JavaScript", "Vite", "Tailwind CSS"],
  },
  {
    title: "User-Friendly AI Chatbot",
    desc: "Modern chatbot with smooth conversational UI, designed for accessible and intuitive interactions.",
    tech: ["React", "TypeScript", "Vite", "shadcn/ui", "Tailwind CSS"],
  },
  {
    title: "Paw-Connect",
    desc: "Platform dedicated to street dog rescue and adoption, connecting animals with caring adopters.",
    tech: ["React", "TypeScript", "Vite", "shadcn/ui", "Tailwind CSS"],
  },
];

const ProjectsSection = () => (
  <section id="projects" className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <SectionHeading title="Projects" subtitle="Things I've built and am proud of" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {projects.map((p) => (
          <div
            key={p.title}
            className="group glass-card rounded-xl p-6 glow-border hover:shadow-card-hover transition-all hover:-translate-y-1 duration-300"
          >
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center mb-4 group-hover:neon-glow transition-all">
              <ExternalLink className="text-primary" size={18} />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-2">{p.title}</h3>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{p.desc}</p>
            <div className="flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="text-xs font-medium bg-accent text-accent-foreground px-2.5 py-1 rounded-full">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
