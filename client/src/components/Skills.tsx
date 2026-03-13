import { Section } from "./Section";

const SKILL_CATEGORIES = [
  {
    title: "Data Science",
    skills: ["Python", "R", "SQL", "Pandas", "NumPy", "SciPy", "Jupyter"],
  },
  {
    title: "Machine Learning",
    skills: ["Scikit-learn", "PyTorch", "TensorFlow", "Feature Engineering", "Model Evaluation", "LLM Integration", "Sentiment Analysis", "Anomaly Detection"],
  },
  {
    title: "Product",
    skills: ["Product Metrics", "Experimentation", "A/B Testing", "User Research", "Product Strategy"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Docker", "Tableau", "Power BI", "AWS", "REST APIs"],
  },
];

export function Skills() {
  return (
    <Section id="skills" title="Tech Arsenal" subtitle="Skills and tools I work with.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SKILL_CATEGORIES.map((category, idx) => (
          <div
            key={idx}
            className="bg-card border border-border/50 rounded-2xl p-5 hover:border-primary/30 transition-colors"
          >
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider mb-3">{category.title}</h3>
            <div className="flex flex-wrap gap-1.5">
              {category.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="text-xs px-2.5 py-1 bg-muted text-muted-foreground rounded-md font-medium hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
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
