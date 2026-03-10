import { Section } from "./Section";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { Button } from "@/components/ui/button";

const PROJECTS = [
  {
    title: "Customer Churn Predictor",
    description: "Built a machine learning pipeline using Python and Scikit-learn to predict customer churn. Engineered features from raw usage logs and achieved 85% accuracy. Deployed as a microservice on AWS.",
    tech: ["Python", "Scikit-learn", "AWS", "Pandas"],
    github: "https://github.com/navroop-ch",
    demo: "#",
  },
  {
    title: "A/B Testing Analytics Dashboard",
    description: "Developed an interactive dashboard in Tableau for product managers to monitor experiment metrics. Reduced reporting time by 40% and enabled self-serve analytics for non-technical stakeholders.",
    tech: ["Tableau", "SQL", "Product Metrics", "Data Vis"],
    github: "https://github.com/navroop-ch",
    demo: "#",
  },
  {
    title: "E-Commerce Recommendation Engine",
    description: "Designed a collaborative filtering recommendation system that increased average order value by 12% in simulated tests. Processed over 100k+ transaction records to find item-item similarities.",
    tech: ["Python", "NumPy", "Jupyter", "Machine Learning"],
    github: "https://github.com/navroop-ch",
    demo: "#",
  },
  {
    title: "FinTech Product Growth Case Study",
    description: "Conducted deep-dive user research and quantitative analysis to propose a new onboarding flow for a mock FinTech app. Identified a 20% drop-off point and formulated an experimentation roadmap.",
    tech: ["Product Strategy", "User Research", "Experimentation"],
    github: "https://github.com/navroop-ch",
    demo: "#",
  },
];

export function Projects() {
  return (
    <Section id="projects" title="Featured Projects" subtitle="A selection of my recent data science and product work.">
      <div className="grid md:grid-cols-2 gap-8">
        {PROJECTS.map((project, idx) => (
          <div 
            key={idx} 
            className="flex flex-col bg-card border border-border/50 rounded-3xl overflow-hidden hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-300"
          >
            <div className="h-48 bg-muted relative overflow-hidden flex items-center justify-center border-b border-border/50">
              {/* Abstract pattern placeholder for project image */}
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary via-background to-background"></div>
              <div className="relative text-primary/40 font-display font-bold text-4xl opacity-50 tracking-widest uppercase rotate-[-5deg]">
                {project.title.split(' ')[0]}
              </div>
            </div>
            
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-2xl font-bold font-display text-foreground mb-3">{project.title}</h3>
              <p className="text-muted-foreground mb-6 flex-grow leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((tech, tIdx) => (
                  <span key={tIdx} className="text-xs font-medium px-2.5 py-1 bg-primary/10 text-primary rounded-md">
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center gap-4 mt-auto pt-4 border-t border-border/50">
                <Button variant="outline" size="sm" className="rounded-full gap-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all" asChild>
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <FaGithub /> GitHub
                  </a>
                </Button>
                <Button variant="ghost" size="sm" className="rounded-full gap-2 hover:bg-muted" asChild>
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    <FaExternalLinkAlt className="w-3 h-3" /> Demo
                  </a>
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
