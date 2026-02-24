import SectionHeading from "./SectionHeading";
import { Globe, Bot, Server, BookOpen } from "lucide-react";

const services = [
  { icon: Globe, title: "Web Development", desc: "Basic websites using HTML, CSS, and JavaScript with clean, responsive layouts." },
  { icon: Bot, title: "AI Chatbot Projects", desc: "Beginner-level AI chatbots using prompt-based systems and modern UI frameworks." },
  { icon: Server, title: "Backend APIs", desc: "Simple REST APIs built with FastAPI for lightweight data handling and integrations." },
  { icon: BookOpen, title: "Academic Support", desc: "Helping fellow students with web-based academic and capstone projects." },
];

const ServicesSection = () => (
  <section id="services" className="py-20 bg-card">
    <div className="container mx-auto px-4">
      <SectionHeading title="Services" subtitle="What I can help with — always learning, always growing" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {services.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="group text-center glass-card p-6 rounded-xl glow-border hover:shadow-card-hover transition-all hover:-translate-y-1 duration-300">
            <div className="w-12 h-12 mx-auto rounded-lg bg-accent flex items-center justify-center mb-4 group-hover:neon-glow transition-all">
              <Icon className="text-primary" size={22} />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
