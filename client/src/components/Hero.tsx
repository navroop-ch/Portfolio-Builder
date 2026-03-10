import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { MapPin, ArrowRight, Download } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent/20 blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-purple-500/20 blob animation-delay-4000"></div>
        <div className="absolute inset-0 bg-background/50 backdrop-blur-[100px]"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 border border-border/50 text-sm font-medium mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available for new opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold font-display leading-tight mb-4"
          >
            Hi, I'm <span className="text-gradient">Navroop Chandwani</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-3xl text-foreground font-medium mb-6"
          >
            Product Enthusiast with Data Science Experience.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg text-muted-foreground mb-8 max-w-2xl leading-relaxed"
          >
            I am passionate about the intersection of product and data. I love building 
            data-driven products and am intensely curious about technology and its 
            impact on business strategy.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 mb-10"
          >
            <ScrollLink to="projects" smooth={true} offset={-80} duration={500}>
              <Button size="lg" className="rounded-full gap-2 group text-base px-8 h-14 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25">
                View Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </ScrollLink>
            
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg" className="rounded-full gap-2 text-base px-8 h-14 border-border/50 hover:bg-muted/50 backdrop-blur-sm">
                <Download className="w-4 h-4" />
                Resume
              </Button>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex items-center gap-6 text-muted-foreground"
          >
            <div className="flex items-center gap-2 text-sm font-medium border-r border-border/50 pr-6">
              <MapPin className="w-4 h-4 text-primary" />
              India
            </div>
            <div className="flex gap-4">
              <a href="https://github.com/navroop-ch" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors p-2 hover:bg-primary/10 rounded-full">
                <FaGithub className="w-5 h-5" />
                <span className="sr-only">GitHub</span>
              </a>
              <a href="https://www.linkedin.com/in/navroopchandwani/" target="_blank" rel="noreferrer" className="hover:text-[#0A66C2] transition-colors p-2 hover:bg-[#0A66C2]/10 rounded-full">
                <FaLinkedin className="w-5 h-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a href="mailto:navroop.chandwani@mail.utoronto.ca" className="hover:text-accent transition-colors p-2 hover:bg-accent/10 rounded-full">
                <FaEnvelope className="w-5 h-5" />
                <span className="sr-only">Email</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
