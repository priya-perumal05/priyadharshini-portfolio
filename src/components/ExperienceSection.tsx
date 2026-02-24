import SectionHeading from "./SectionHeading";
import { Briefcase } from "lucide-react";

const ExperienceSection = () => (
  <section id="experience" className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <SectionHeading title="Experience" subtitle="Professional exposure and internships" />
      <div className="max-w-xl mx-auto">
        <div className="relative pl-8 border-l-2 border-primary/30">
          <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-gradient-primary flex items-center justify-center neon-glow">
            <Briefcase size={14} className="text-primary-foreground" />
          </div>
          <div className="glass-card rounded-xl p-6 glow-border">
            <span className="text-xs font-medium text-primary bg-accent px-3 py-1 rounded-full">Feb 2025 (1 month)</span>
            <h3 className="font-display text-lg font-semibold text-foreground mt-3">Gen AI Developer Intern</h3>
            <p className="text-muted-foreground text-sm mt-1">Vulture Lines Tech Management Pvt. Ltd.</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground list-disc list-inside">
              <li>Introduction to Generative AI concepts and models</li>
              <li>Exposure to AI tools and prompt-based systems</li>
              <li>Collaboration in AI-assisted development workflows</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ExperienceSection;
