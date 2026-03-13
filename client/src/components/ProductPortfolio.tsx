import { Section } from "./Section";
import { Clock } from "lucide-react";

// Add real case studies here when ready by replacing the placeholder entries.
const CASE_STUDIES = [
  {
    title: "Product Growth Case Study",
    description:
      "An in-depth analysis of growth levers, funnel optimization, and metric-driven experimentation for a consumer product.",
  },
  {
    title: "Product Metrics Deep Dive",
    description:
      "Exploration of North Star metrics, counter-metrics, and instrumentation strategies for a SaaS product.",
  },
  {
    title: "User Experience Improvement Analysis",
    description:
      "User research synthesis and UX recommendations to reduce friction and improve onboarding conversion.",
  },
];

export function ProductPortfolio() {
  return (
    <Section id="product" title="Product Portfolio" subtitle="Case studies and product thinking work.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CASE_STUDIES.map((cs, idx) => (
          <div
            key={idx}
            className="relative bg-card border border-border/50 border-dashed rounded-2xl p-6 flex flex-col gap-4 opacity-70 hover:opacity-90 transition-opacity"
          >
            <div className="flex items-start justify-between gap-2">
              <h4 className="text-base font-bold text-foreground leading-snug">{cs.title}</h4>
              <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 bg-muted text-muted-foreground rounded-full whitespace-nowrap shrink-0">
                <Clock className="w-3 h-3" />
                Coming Soon
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{cs.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
