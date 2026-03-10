import { Section } from "./Section";

const EXPERIENCES = [
  {
    role: "Technical Analyst",
    org: "Oracle",
    date: "Nov 2024 – Sept 2025",
    location: "Toronto, ON",
    bullets: [
      "Partnered with enterprise clients during system implementation and post-go-live support, advising on NetSuite best practices.",
      "Provided technical support to global clients, resolving configuration errors, integration failures, and workflow issues.",
      "Resolved database errors and collaborated with engineering teams to prioritize bug fixes and enhance support tools.",
      "Delivered technical documentation and knowledge sessions that reduced support requests by 15%."
    ]
  },
  {
    role: "Computational Statistics Intern",
    org: "Cognitive Systems Corp.",
    date: "May 2022 – May 2023",
    location: "Waterloo, ON",
    bullets: [
      "Conducted time-series analysis using Monte Carlo simulations, improving device localization accuracy to 90%.",
      "Engineered features and implemented ML classifiers (KNN, Random Forest, Naive Bayes) for motion detection.",
      "Developed Bayesian network models in Python with performance validation using F1 scores and confusion matrices.",
      "Presented findings to cross-disciplinary teams of 30+ engineers, ensuring project milestones were met."
    ]
  },
  {
    role: "Graduate Research Assistant",
    org: "University of Toronto",
    date: "Sept 2024 – Present",
    location: "Mississauga, ON",
    bullets: [
      "Reviewed and graded student assignments on resumes, cover letters, and job search strategies.",
      "Suggested curriculum improvements including case studies and interactive exercises for 300+ students.",
      "Collaborated with program managers to evaluate and enhance Work-Readiness Modules for professional development."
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
