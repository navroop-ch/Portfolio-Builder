import { Section } from "./Section";

const EXPERIENCES = [
  {
    role: "Data Science Project Experience",
    org: "University Projects / Independent Work",
    date: "2023 - Present",
    bullets: [
      "Built end-to-end machine learning pipelines leveraging Python, Pandas, and Scikit-learn.",
      "Conducted exploratory data analysis (EDA) on large datasets to extract actionable business insights.",
      "Designed and evaluated supervised learning models to predict metrics like customer churn and sales forecasting."
    ]
  },
  {
    role: "Product Case Study Work",
    org: "Product Thinking Forums & Hackathons",
    date: "2022 - 2023",
    bullets: [
      "Conceptualized data-driven product features by analyzing user pain points and market gaps.",
      "Developed comprehensive A/B testing strategies to validate feature hypotheses before engineering hand-off.",
      "Created wireframes and defined core product metrics (North Star, Counter metrics) for MVP launches."
    ]
  },
  {
    role: "Research / Analytics Experience",
    org: "Academic Research Labs",
    date: "2021 - 2022",
    bullets: [
      "Gathered, cleaned, and normalized messy datasets using SQL and Python scripts.",
      "Visualized research findings through Tableau and Matplotlib to present to non-technical stakeholders.",
      "Applied statistical testing to validate significance of observed trends in the data."
    ]
  }
];

export function Experience() {
  return (
    <Section id="experience" title="Experience" subtitle="My professional and academic journey so far.">
      <div className="relative border-l border-border/50 ml-4 md:ml-6 space-y-12 pb-8">
        {EXPERIENCES.map((exp, idx) => (
          <div key={idx} className="relative pl-8 md:pl-12 group">
            {/* Timeline node */}
            <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-border group-hover:bg-primary transition-colors duration-300 ring-4 ring-background" />
            <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-primary/20 opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-300" />
            
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4 gap-2">
              <div>
                <h3 className="text-xl md:text-2xl font-bold font-display text-foreground">{exp.role}</h3>
                <h4 className="text-lg text-primary font-medium">{exp.org}</h4>
              </div>
              <span className="inline-block px-3 py-1 bg-muted rounded-full text-sm font-medium text-muted-foreground whitespace-nowrap self-start">
                {exp.date}
              </span>
            </div>
            
            <ul className="space-y-3 text-muted-foreground">
              {exp.bullets.map((bullet, bIdx) => (
                <li key={bIdx} className="relative pl-6">
                  <span className="absolute left-0 top-2.5 w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
