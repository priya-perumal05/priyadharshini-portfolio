import SectionHeading from "./SectionHeading";
import { GraduationCap } from "lucide-react";

const EducationSection = () => (
  <section id="education" className="py-20 bg-card">
    <div className="container mx-auto px-4">
      <SectionHeading title="Education" subtitle="My academic journey" />
      <div className="max-w-xl mx-auto">
        <div className="relative pl-8 border-l-2 border-primary/30">
          <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-gradient-primary flex items-center justify-center neon-glow">
            <GraduationCap size={14} className="text-primary-foreground" />
          </div>
          <div className="glass-card rounded-xl p-6 glow-border">
            <span className="text-xs font-medium text-primary bg-accent px-3 py-1 rounded-full">2023 – 2027</span>
            <h3 className="font-display text-lg font-semibold text-foreground mt-3">B.Tech – Computer Science & Business Systems</h3>
            <p className="text-muted-foreground text-sm mt-1">Panimalar Engineering College</p>
            <p className="text-muted-foreground text-sm mt-2">Focused on software development, data structures, and business systems integration.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default EducationSection;
