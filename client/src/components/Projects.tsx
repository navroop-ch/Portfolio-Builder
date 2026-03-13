import { Section } from "./Section";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { Button } from "@/components/ui/button";

// ── Data ─────────────────────────────────────────────────────────────────────
// Add new projects by extending these arrays.

const DS_ML_PROJECTS = [
  {
    title: "GAN Image Transformer",
    description:
      "Image style transformation using Generative Adversarial Networks to convert images into artistic representations.",
    tech: ["Python", "PyTorch", "GANs", "Deep Learning", "Computer Vision"],
    github: "https://github.com/navroop-ch/GAN_Image_Transformer",
    demo: null,
    paper: null,
    date: "October 2023",
  },
  {
    title: "WFH Employee Burnout Prediction",
    description:
      "Machine learning model predicting employee burnout risk using work-from-home behavioral and productivity data.",
    tech: ["Python", "Pandas", "Scikit-learn", "Data Preprocessing", "Machine Learning"],
    github: "https://github.com/navroop-ch/WFH-Employee-Burnout-Prediction",
    demo: null,
    paper: null,
    date: null,
  },
];

const SOFTWARE_PROJECTS = [
  {
    title: "EduConnect",
    description:
      "Full-stack platform designed to improve student collaboration and academic resource sharing.",
    tech: ["Java", "Spring Boot", "REST APIs", "Software Architecture"],
    github: "https://github.com/navroop-ch/EduConnect-CSC301",
    demo: null,
    paper: null,
    date: "February 2024",
  },
  {
    title: "Digital Distribution System for Video Games",
    description:
      "Backend architecture for a digital distribution platform handling catalog management, transactions, and user systems.",
    tech: ["Java", "Object-Oriented Design", "Backend Architecture", "Databases"],
    github: "https://github.com/navroop-ch/Digital_Distribution_System",
    demo: null,
    paper: null,
    date: null,
  },
];

const RESEARCH_PROJECTS = [
  {
    title: "Intelligent Auto-Scaling in Cloud Infrastructure",
    description:
      "Research exploring intelligent resource allocation strategies using machine learning and reinforcement learning for scalable cloud infrastructure.",
    tech: ["Cloud Computing", "Distributed Systems", "Machine Learning", "Reinforcement Learning"],
    github: null,
    demo: null,
    paper: "intelligent-auto-scaling-paper-link",
    date: "2024 — Published in Springer",
  },
];

// ── Sub-components ────────────────────────────────────────────────────────────

interface ProjectCardProps {
  title: string;
  description: string;
  tech: string[];
  github: string | null;
  demo: string | null;
  paper: string | null;
  date: string | null;
}

function ProjectCard({ title, description, tech, github, demo, paper, date }: ProjectCardProps) {
  return (
    <div className="flex flex-col bg-card border border-border/50 rounded-2xl p-6 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/8 hover:border-primary/30 transition-all duration-300">
      <div className="flex justify-between items-start mb-3 gap-2">
        <h4 className="text-base font-bold text-foreground leading-snug">{title}</h4>
        {date && (
          <span className="text-xs font-medium px-2 py-0.5 bg-muted text-muted-foreground rounded-md whitespace-nowrap shrink-0">
            {date}
          </span>
        )}
      </div>

      <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-grow">{description}</p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {tech.map((t, i) => (
          <span key={i} className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-md font-medium">
            {t}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-border/40">
        {github && (
          <Button variant="outline" size="sm" className="rounded-full gap-1.5 text-xs hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all" asChild>
            <a href={github} target="_blank" rel="noreferrer">
              <FaGithub className="w-3.5 h-3.5" /> GitHub
            </a>
          </Button>
        )}
        {demo && (
          <Button variant="ghost" size="sm" className="rounded-full gap-1.5 text-xs hover:bg-muted" asChild>
            <a href={demo} target="_blank" rel="noreferrer">
              <FaExternalLinkAlt className="w-3 h-3" /> Demo
            </a>
          </Button>
        )}
        {paper && (
          <Button variant="outline" size="sm" className="rounded-full gap-1.5 text-xs hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all" asChild>
            <a href={paper} target="_blank" rel="noreferrer">
              <FaExternalLinkAlt className="w-3 h-3" /> View Paper
            </a>
          </Button>
        )}
      </div>
    </div>
  );
}

function ProjectGroup({ heading, projects }: { heading: string; projects: ProjectCardProps[] }) {
  return (
    <div className="mb-14 last:mb-0">
      <h3 className="text-xl font-bold font-display text-foreground mb-6 pb-3 border-b border-border/50">
        {heading}
      </h3>
      <div className="grid sm:grid-cols-2 gap-5">
        {projects.map((p, i) => (
          <ProjectCard key={i} {...p} />
        ))}
      </div>
    </div>
  );
}

// ── Main export ───────────────────────────────────────────────────────────────

export function Projects() {
  return (
    <Section id="projects" title="Projects" subtitle="A selection of my technical and research work.">
      <ProjectGroup heading="Data Science & Machine Learning" projects={DS_ML_PROJECTS} />
      <ProjectGroup heading="Software / Systems" projects={SOFTWARE_PROJECTS} />
      <ProjectGroup heading="Research" projects={RESEARCH_PROJECTS} />
    </Section>
  );
}
