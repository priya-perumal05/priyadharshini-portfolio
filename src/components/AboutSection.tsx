import SectionHeading from "./SectionHeading";
import { Code2, Lightbulb, Users } from "lucide-react";

const highlights = [
  { icon: Code2, label: "Full Stack Focus", desc: "Building skills in both frontend and backend web development." },
  { icon: Lightbulb, label: "AI Enthusiast", desc: "Exploring generative AI tools and prompt-based systems." },
  { icon: Users, label: "Team Player", desc: "Eager to collaborate, learn from peers, and contribute to real projects." },
];

const AboutSection = () => (
  <section id="about" className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <SectionHeading title="About Me" subtitle="Get to know me a little better" />
      <div className="max-w-3xl mx-auto text-center mb-12">
        <p className="text-muted-foreground leading-relaxed">
          I'm Priyadharshini, a B.Tech student specializing in Computer Science and Business Systems at Panimalar Engineering College (expected graduation: 2027). I'm deeply interested in full stack web development and enjoy working with Java, SQL, and modern web frameworks. I'm actively building projects, learning AI-powered tools, and looking for internships and collaborative opportunities to accelerate my growth as a developer.
        </p>
      </div>
      <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
        {highlights.map(({ icon: Icon, label, desc }) => (
          <div key={label} className="group glass-card p-6 rounded-xl hover:shadow-card-hover hover:glow-border transition-all duration-300 hover:-translate-y-1 text-center">
            <div className="w-12 h-12 mx-auto rounded-lg bg-accent flex items-center justify-center mb-4 group-hover:neon-glow transition-all">
              <Icon className="text-primary" size={22} />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-1">{label}</h3>
            <p className="text-sm text-muted-foreground">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
