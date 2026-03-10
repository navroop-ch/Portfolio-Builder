import { Section } from "./Section";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { Button } from "@/components/ui/button";

const PROJECTS = [
  {
    title: "VanGogh Style Painting Generator",
    description: "Built and trained a CycleGAN to generate Van Gogh-style transformations of photos. Achieved 85% style-transfer accuracy using FID metrics. Demonstrates advanced deep learning techniques for artistic style transfer.",
    tech: ["PyTorch", "TensorFlow", "CycleGAN", "MatplotLib"],
    github: "https://github.com/navroop-ch",
    demo: "#",
    date: "October 2023"
  },
  {
    title: "EduConnect",
    description: "Engineered a collaborative platform with real-time messaging, scheduling, and announcements. Deployed Flask microservices and PostgreSQL backend for scalable, responsive performance serving collaborative learning workflows.",
    tech: ["Flask", "React", "JavaScript", "PostgreSQL", "REST API", "Microservices"],
    github: "https://github.com/navroop-ch",
    demo: "#",
    date: "February 2024"
  },
  {
    title: "Wi-Fi Sensing & Motion Detection",
    description: "Conducted time-series analysis of Wi-Fi sensing data using Monte Carlo simulations and statistical modeling. Improved device localization accuracy to 90% and engineered ML classifiers (KNN, Random Forest, Naive Bayes).",
    tech: ["Python", "Machine Learning", "Statistical Modeling", "Signal Processing"],
    github: "https://github.com/navroop-ch",
    demo: "#",
    date: "2022 – 2023"
  },
  {
    title: "Intelligent Auto-scaling Research",
    description: "Co-authored research paper on machine learning and reinforcement learning for cloud infrastructure auto-scaling. Published in 'Advances in Data-Driven Computing and Intelligent Systems' (Springer, Vol. 2, 2024).",
    tech: ["Machine Learning", "Reinforcement Learning", "Cloud Systems", "Research"],
    github: "https://github.com/navroop-ch",
    demo: "#",
    date: "2024"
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
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-2xl font-bold font-display text-foreground flex-grow">{project.title}</h3>
                {project.date && <span className="text-xs font-medium px-2.5 py-1 bg-muted text-muted-foreground rounded-md ml-2 whitespace-nowrap">{project.date}</span>}
              </div>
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
