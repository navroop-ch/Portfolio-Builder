import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionProps {
  id: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, title, subtitle, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`py-24 relative overflow-hidden ${className}`}>
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {(title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center md:text-left"
          >
            {title && (
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-4 text-foreground">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-muted-foreground text-lg md:text-xl max-w-2xl">
                {subtitle}
              </p>
            )}
            {title && <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent mt-6 mx-auto md:mx-0 rounded-full" />}
          </motion.div>
        )}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
