import SectionHeading from "./SectionHeading";

interface Skill {
  name: string;
  level: number;
}

interface SkillGroup {
  category: string;
  skills: Skill[];
}

const skillGroups: SkillGroup[] = [
  {
    category: "Programming Languages",
    skills: [
      { name: "Java", level: 60 },
      { name: "Python", level: 35 },
      { name: "JavaScript", level: 40 },
    ],
  },
  {
    category: "Web Technologies",
    skills: [
      { name: "HTML", level: 75 },
      { name: "CSS", level: 70 },
      { name: "React", level: 50 },
    ],
  },
  {
    category: "Frameworks & Tools",
    skills: [
      { name: "Vite", level: 55 },
      { name: "FastAPI", level: 35 },
      { name: "Git", level: 50 },
    ],
  },
  {
    category: "Databases & AI",
    skills: [
      { name: "SQL", level: 55 },
      { name: "AI Chatbots", level: 30 },
      { name: "Prompt Engineering", level: 40 },
    ],
  },
];

const SkillsSection = () => (
  <section id="skills" className="py-20 bg-card">
    <div className="container mx-auto px-4">
      <SectionHeading title="Skills" subtitle="Technologies and tools I work with" />
      <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
        {skillGroups.map((group) => (
          <div key={group.category} className="glass-card rounded-xl p-6 glow-border hover:shadow-card-hover transition-all duration-300">
            <h3 className="font-display font-semibold text-foreground mb-4">{group.category}</h3>
            <div className="space-y-4">
              {group.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-foreground font-medium">{skill.name}</span>
                    <span className="text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-neon transition-all duration-700"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
