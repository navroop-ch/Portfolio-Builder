import { Section } from "./Section";
import { FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Resume() {
  return (
    <Section id="resume" title="Resume">
      <div className="glass-card rounded-3xl p-8 md:p-12 text-center max-w-3xl mx-auto">
        <div className="w-20 h-20 mx-auto bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
          <FileText className="w-10 h-10" />
        </div>
        
        <h3 className="text-2xl font-bold font-display text-foreground mb-4">
          Want the full picture?
        </h3>
        
        <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
          Get a comprehensive overview of my experience, technical skills, education, and projects by downloading my full resume.
        </p>
        
        {/* Important Note for Developers: 
            Ensure `resume.pdf` is placed in the `client/public/` directory so it serves at `/resume.pdf`. */}
        {/* Replace client/public/resume.pdf with your actual resume file */}
        <a href="/resume.pdf" download>
          <Button size="lg" className="rounded-full px-8 gap-2 bg-gradient-to-r from-primary to-primary/80 hover:shadow-lg hover:shadow-primary/30 transition-all">
            <Download className="w-5 h-5" />
            Download Resume (PDF)
          </Button>
        </a>
      </div>
    </Section>
  );
}
