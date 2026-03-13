import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { MapPin, ArrowRight, Download } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10 w-full">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-12 md:gap-20">

          {/* Text Column */}
          <div className="flex-1 order-2 md:order-1">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-sm font-medium text-muted-foreground tracking-widest uppercase mb-4"
            >
              Portfolio
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold font-display leading-tight mb-3 text-foreground"
            >
              Navroop Chandwani
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground font-medium mb-5"
            >
              Product Enthusiast with Data Science Experience
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-base text-muted-foreground mb-8 max-w-xl leading-relaxed"
            >
              Interested in building data-driven products and applying machine learning to solve real-world problems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center gap-3 mb-8"
            >
              <ScrollLink to="projects" smooth={true} offset={-80} duration={500}>
                <Button size="default" className="rounded-full gap-2 group px-6 bg-primary hover:bg-primary/90 text-primary-foreground">
                  View Projects
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </ScrollLink>

              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="default" className="rounded-full gap-2 px-6 border-border/60 hover:bg-muted/50">
                  <Download className="w-4 h-4" />
                  Download Resume
                </Button>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="flex items-center gap-5 text-muted-foreground"
            >
              <div className="flex items-center gap-1.5 text-sm pr-5 border-r border-border/50">
                <MapPin className="w-3.5 h-3.5" />
                India
              </div>
              <div className="flex gap-3">
                <a href="https://github.com/navroop-ch" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors p-1.5 hover:bg-muted rounded-lg">
                  <FaGithub className="w-4.5 h-4.5" />
                  <span className="sr-only">GitHub</span>
                </a>
                <a href="https://www.linkedin.com/in/navroopchandwani/" target="_blank" rel="noreferrer" className="hover:text-[#0A66C2] transition-colors p-1.5 hover:bg-muted rounded-lg">
                  <FaLinkedin className="w-4.5 h-4.5" />
                  <span className="sr-only">LinkedIn</span>
                </a>
                <a href="mailto:navroop.chandwani@mail.utoronto.ca" className="hover:text-foreground transition-colors p-1.5 hover:bg-muted rounded-lg">
                  <FaEnvelope className="w-4.5 h-4.5" />
                  <span className="sr-only">Email</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Profile Photo Column */}
          {/* Replace /profile.jpg in client/public/ with your actual headshot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 md:order-2 flex-shrink-0"
          >
            <div className="relative w-48 h-48 md:w-64 md:h-64">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-muted blur-2xl scale-110" />
              <img
                src="/profile.jpg"
                alt="Navroop Chandwani"
                className="relative w-full h-full object-cover rounded-full border-2 border-border/50 shadow-2xl"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
