import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" title="About Me" subtitle="Who I am and what drives me.">
      <div className="grid md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-2 relative group">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
          <div className="relative aspect-square rounded-3xl overflow-hidden border border-border/50 bg-card p-2 shadow-2xl">
            {/* profile placeholder professional headshot */}
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80" 
              alt="Navroop Chandwani" 
              className="w-full h-full object-cover rounded-2xl grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </div>
        
        <div className="md:col-span-3 space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p>
            I'm a <strong className="text-foreground font-semibold">Computer Science and Mathematics</strong> graduate 
            from the University of Toronto (Dean's List Scholar, Sept 2019 – June 2024) with a deeply analytical mindset. 
            My academic foundation in rigorous mathematics and computational thinking has shaped my approach to 
            problem-solving and data analysis.
          </p>
          <p>
            I specialize in <strong className="text-foreground font-semibold">Data Science, AI, and Product Thinking</strong>. 
            Over the past few years, I've gathered extensive experience analyzing complex 
            datasets to solve tangible business problems. Whether it's building predictive 
            models or conceptualizing a product feature, my focus is always on the end-user 
            and the business value.
          </p>
          <p>
            When I'm not diving into data or sketching out product wireframes, you'll find me exploring the 
            latest trends in technology, participating in hackathons, or reading up on business strategy and behavioral economics.
          </p>
        </div>
      </div>
    </Section>
  );
}
