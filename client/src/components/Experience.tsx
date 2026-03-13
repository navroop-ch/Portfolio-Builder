import { Section } from "./Section";

const EXPERIENCES = [
  {
    role: "Technical Product Analyst",
    org: "Oracle",
    date: "Nov 2024 – Sept 2025",
    location: "Toronto, ON",
    tools: ["SQL", "NetSuite", "ERP Systems", "Data Analysis", "Product Metrics", "REST APIs"],
  },
  {
    role: "Data Science Intern",
    org: "Cognitive Systems Corp.",
    date: "May 2022 – May 2023",
    location: "Waterloo, ON",
    tools: ["Python", "Pandas", "Scikit-learn", "Feature Engineering", "Model Evaluation", "Random Forest", "Naive Bayes", "Data Cleaning"],
  },
  {
    role: "Graduate Research Assistant",
    org: "University of Toronto",
    date: "Sept 2024 – Present",
    location: "Mississauga, ON",
    tools: ["Research", "Quercus LMS", "Curriculum Design", "Assessment"],
  },
];

export function Experience() {
  return (
    <Section id="experience" title="Experience" subtitle="My professional journey.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {EXPERIENCES.map((exp, idx) => (
          <div
            key={idx}
            className="bg-card border border-border/50 rounded-2xl p-6 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group"
          >
            <div className="mb-4">
              <h3 className="text-base font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                {exp.role}
              </h3>
              <p className="text-sm font-semibold text-muted-foreground">{exp.org}</p>
              <p className="text-xs text-muted-foreground/70 mt-0.5">{exp.location}</p>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {exp.tools.map((tool, tIdx) => (
                <span
                  key={tIdx}
                  className="text-xs px-2 py-0.5 bg-muted text-muted-foreground rounded-md"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="pt-3 border-t border-border/40">
              <p className="text-xs font-medium text-muted-foreground">{exp.date}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
