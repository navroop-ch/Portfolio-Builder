import { Section } from "./Section";
import { Code, Database, BrainCircuit, Lightbulb, PenTool } from "lucide-react";

const SKILL_CATEGORIES = [
  {
    title: "Data Science",
    icon: <Database className="w-5 h-5" />,
    skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "SQL"],
  },
  {
    title: "Machine Learning",
    icon: <BrainCircuit className="w-5 h-5" />,
    skills: ["Supervised Learning", "Model Evaluation", "Feature Engineering", "Predictive Analytics"],
  },
  {
    title: "Product Skills",
    icon: <Lightbulb className="w-5 h-5" />,
    skills: ["Product Strategy", "Experimentation", "Metrics & Analytics", "A/B Testing", "User Research"],
  },
  {
    title: "Tools & Vis",
    icon: <PenTool className="w-5 h-5" />,
    skills: ["Git", "GitHub", "Jupyter", "Tableau", "Power BI", "AWS"],
  },
];

export function Skills() {
  return (
    <Section id="skills" title="Technical Arsenal" subtitle="The tools and methodologies I use to build solutions.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {SKILL_CATEGORIES.map((category, idx) => (
          <div 
            key={idx} 
            className="bg-card rounded-3xl p-6 border border-border/50 hover:border-primary/50 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-muted/50 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary/10 transition-all">
              {category.icon}
            </div>
            <h3 className="text-xl font-bold text-foreground mb-4 font-display">{category.title}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, sIdx) => (
                <span 
                  key={sIdx} 
                  className="px-3 py-1.5 bg-background border border-border rounded-lg text-sm font-medium text-muted-foreground group-hover:border-primary/20 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
