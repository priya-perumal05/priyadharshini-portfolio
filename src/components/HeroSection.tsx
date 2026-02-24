import profileImg from "@/assets/profile.jpg";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

const HeroSection = () => (
  <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-background">
    {/* Animated background blobs */}
    <div className="absolute top-20 right-10 w-96 h-96 rounded-full bg-primary/10 blur-[100px] animate-pulse-glow" />
    <div className="absolute bottom-20 left-10 w-[500px] h-[500px] rounded-full bg-accent/30 blur-[120px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px]" />

    {/* Orbiting decorative elements */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] hidden lg:block">
      <div className="absolute w-2 h-2 rounded-full bg-primary/40 animate-orbit" />
      <div className="absolute w-1.5 h-1.5 rounded-full bg-accent-foreground/30 animate-orbit" style={{ animationDelay: "-7s", animationDuration: "25s" }} />
    </div>

    <div className="container mx-auto px-4 py-24 flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20 relative z-10">
      {/* Text */}
      <div className="flex-1 text-center lg:text-left animate-fade-in">
        <p className="text-primary font-medium mb-2 tracking-widest text-sm uppercase">Hello, I'm</p>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-4">
          <span className="text-gradient">Priyadharshini</span>
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-4">
          Aspiring Full Stack Developer | Web & AI Enthusiast
        </p>
        <p className="text-muted-foreground max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed">
          B.Tech student passionate about building user-centric web applications with modern technologies. Eager to learn, collaborate, and grow.
        </p>

        <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-medium shadow-neon hover:opacity-90 transition-opacity"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg glow-border text-primary font-medium hover:bg-accent/30 transition-colors"
          >
            Contact Me
          </a>
        </div>

        <div className="flex gap-4 justify-center lg:justify-start">
          <a href="https://github.com/priya-perumal05" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary hover:neon-glow transition-all p-2 rounded-lg">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/priyadharshini-p-b453842b2" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-all p-2 rounded-lg">
            <Linkedin size={20} />
          </a>
          <a href="mailto:priyadharshini.p0210@gmail.com" className="text-muted-foreground hover:text-primary transition-all p-2 rounded-lg">
            <Mail size={20} />
          </a>
        </div>
      </div>

      {/* Image */}
      <div className="flex-shrink-0 animate-scale-in">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-30 blur-3xl scale-125 animate-pulse-glow" />
          <div className="absolute inset-0 rounded-full neon-glow scale-105" />
          <img
            src={profileImg}
            alt="Priyadharshini – Aspiring Full Stack Developer"
            className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full object-cover border-2 border-primary/30 shadow-hero"
          />
        </div>
      </div>
    </div>

    {/* Scroll indicator */}
    <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float text-muted-foreground hover:text-primary transition-colors">
      <ArrowDown size={24} />
    </a>
  </section>
);

export default HeroSection;
