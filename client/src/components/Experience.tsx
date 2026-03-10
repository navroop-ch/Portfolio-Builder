import { Section } from "./Section";

const EXPERIENCES = [
  {
    role: "Technical Analyst",
    org: "Oracle",
    date: "Nov 2024 – Sept 2025",
    location: "Toronto, ON",
    bullets: [
      "Drove enterprise adoption for 100+ customers by leading client-facing implementation and post-go-live support for large-scale ERP deployments.",
      "Resolved 15 high-priority product and integration issues weekly across configuration, workflow, and database layers, eliminating 20% of recurring production defects.",
      "Decreased repeat support requests by 25% through consultative knowledge-transfer sessions and technical documentation.",
      "Enabled customer IT teams to independently maintain and extend their NetSuite environments."
    ]
  },
  {
    role: "Computational Statistics Intern",
    org: "Cognitive Systems Corp.",
    date: "May 2022 – May 2023",
    location: "Waterloo, ON",
    bullets: [
      "Advanced human motion detection by designing feature engineering pipelines and ML classifiers (Random Forest, Naive Bayes) for Wi-Fi sensing systems.",
      "Reached 90% device localization accuracy by analyzing large-scale Wi-Fi time-series data using Monte Carlo simulations and statistical modeling.",
      "Accelerated experimentation cycles by translating ML outputs into product-ready insights in close collaboration with data science and engineering teams.",
      "Strengthened platform scalability by validating models using precision, recall, F1 scores, and confusion matrices."
    ]
  },
  {
    role: "Graduate Research Assistant",
    org: "University of Toronto",
    date: "Sept 2024 – Current",
    location: "Mississauga, ON",
    bullets: [
      "Improved co-op placement outcomes by grading and providing detailed feedback on 1,000+ submissions per term.",
      "Streamlined assessment operations by formalizing grading rubrics, accelerating turnaround time by 30%.",
      "Supported scalability of the experiential education program for 300+ active co-op students annually."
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
                <div className="flex flex-col sm:flex-row sm:gap-4 text-muted-foreground">
                  <h4 className="text-lg text-primary font-medium">{exp.org}</h4>
                  {exp.location && <span className="text-sm">{exp.location}</span>}
                </div>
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
