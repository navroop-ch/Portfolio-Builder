import { Section } from "./Section";
import { GraduationCap } from "lucide-react";

export function About() {
  return (
    <Section id="about" title="About Me" subtitle="Who I am and what drives me.">
      <div className="grid md:grid-cols-5 gap-10 md:gap-16 items-start">

        {/* Profile Photo — replace /profile.jpg in client/public/ with your actual headshot */}
        <div className="md:col-span-2 flex justify-center md:justify-start">
          <div className="relative w-52 h-52 md:w-64 md:h-64 shrink-0">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/15 to-muted blur-2xl scale-110" />
            <img
              src="/profile.jpg"
              alt="Navroop Chandwani"
              className="relative w-full h-full object-cover rounded-full border-2 border-border/50 shadow-xl"
            />
          </div>
        </div>

        {/* Bio + Education */}
        <div className="md:col-span-3 space-y-5 text-base text-muted-foreground leading-relaxed">
          <p>
            I specialize in <strong className="text-foreground font-semibold">Data Science, AI, and Product Thinking</strong>.
            I enjoy analyzing complex datasets, building predictive models, and translating insights into product decisions.
            My focus is always on the end-user and the business value created.
          </p>
          <p>
            When I'm not diving into data or sketching product ideas, I'm exploring the latest in technology,
            reading about business strategy, or thinking through behavioral economics.
          </p>

          {/* Education */}
          <div className="pt-4 border-t border-border/50">
            <div className="flex items-center gap-2 mb-3">
              <GraduationCap className="w-4 h-4 text-primary shrink-0" />
              <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">Education</h4>
            </div>
            <div className="space-y-0.5">
              <p className="font-semibold text-foreground text-sm">University of Toronto</p>
              <p className="text-sm text-muted-foreground">B.Sc. in Computer Science &amp; Mathematics</p>
              <p className="text-sm text-muted-foreground">
                Graduated <strong className="text-foreground">June 2024</strong> &nbsp;·&nbsp;{" "}
                <strong className="text-foreground">Dean's List</strong>
              </p>
            </div>
          </div>
        </div>

      </div>
    </Section>
  );
}
