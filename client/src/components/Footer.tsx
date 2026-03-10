import { Link as ScrollLink } from "react-scroll";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/50 bg-card mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <ScrollLink
              to="home"
              smooth={true}
              duration={500}
              className="text-2xl font-display font-bold cursor-pointer hover:text-primary transition-colors inline-flex items-center gap-2 mb-2"
            >
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-sm shadow-md">
                N
              </span>
              Navroop Chandwani
            </ScrollLink>
            <p className="text-muted-foreground text-sm">
              Product & Data Science Enthusiast
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://github.com/navroop-ch" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors p-2 bg-muted rounded-full hover:bg-muted-foreground/20">
              <FaGithub className="w-5 h-5" />
              <span className="sr-only">GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/navroopchandwani/" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-[#0A66C2] transition-colors p-2 bg-muted rounded-full hover:bg-[#0A66C2]/10">
              <FaLinkedin className="w-5 h-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href="mailto:navroop.chandwani@mail.utoronto.ca" className="text-muted-foreground hover:text-primary transition-colors p-2 bg-muted rounded-full hover:bg-primary/10">
              <FaEnvelope className="w-5 h-5" />
              <span className="sr-only">Email</span>
            </a>
          </div>
        </div>
        
        <div className="border-t border-border/50 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} Navroop Chandwani. All rights reserved.</p>
          <div className="flex gap-6">
            <ScrollLink to="about" smooth={true} className="hover:text-foreground cursor-pointer transition-colors">About</ScrollLink>
            <ScrollLink to="projects" smooth={true} className="hover:text-foreground cursor-pointer transition-colors">Projects</ScrollLink>
            <ScrollLink to="contact" smooth={true} className="hover:text-foreground cursor-pointer transition-colors">Contact</ScrollLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
