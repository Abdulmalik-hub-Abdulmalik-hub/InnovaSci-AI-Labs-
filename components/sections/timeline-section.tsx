import { Badge } from "@/components/ui/badge";

const milestones = [
  {
    year: "2018",
    title: "Founded",
    description: "InnovaSci AI Labs was founded with a vision to transform scientific research through AI.",
    icon: "🚀",
  },
  {
    year: "2019",
    title: "First Product",
    description: "Launched InnovaChem LabSuite as an open-source virtual chemistry platform.",
    icon: "⚗️",
  },
  {
    year: "2020",
    title: "Virtual Labs",
    description: "Introduced VR-supported virtual laboratories for immersive scientific education.",
    icon: "🥽",
  },
  {
    year: "2021",
    title: "Global Expansion",
    description: "Expanded to serve research institutions and universities across 30+ countries.",
    icon: "🌍",
  },
  {
    year: "2022",
    title: "AI Research",
    description: "Launched AI-powered research assistant tools for literature review and hypothesis generation.",
    icon: "🤖",
  },
  {
    year: "2023",
    title: "Open University",
    description: "Introduced decentralized distance-learning platform for global education access.",
    icon: "📚",
  },
  {
    year: "2024",
    title: "Industry Leader",
    description: "Recognized as a leader in AI-powered scientific research and education technology.",
    icon: "👑",
  },
];

export function TimelineSection() {
  return (
    <section className="py-20 md:py-32 bg-background-secondary/50 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container-wide relative z-10">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Our Innovation Journey
          </h2>
          <p className="text-xl text-foreground-secondary max-w-3xl mx-auto">
            From founding to industry leadership, we&apos;ve consistently pushed the boundaries of what&apos;s possible in scientific research and education.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line for desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-accent to-primary transform -translate-x-1/2" />

          {/* Timeline items */}
          <div className="space-y-8 md:space-y-0">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`md:flex md:gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Left content (desktop even items, all items mobile) */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? "" : "md:text-right"}`}>
                  <div
                    className={`group p-6 md:p-8 rounded-2xl bg-background border-2 border-border/50 hover:border-primary/50 hover:shadow-lg transition-all duration-300 ${
                      index % 2 === 0 ? "md:text-right" : ""
                    }`}
                  >
                    <div className="flex items-start gap-4 md:flex-row-reverse">
                      {/* Content */}
                      <div className="flex-grow">
                        <Badge variant="outline" className="mb-3 inline-block">
                          {milestone.year}
                        </Badge>
                        <h3 className="text-2xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                          {milestone.title}
                        </h3>
                        <p className="text-foreground-secondary leading-relaxed">
                          {milestone.description}
                        </p>
                      </div>

                      {/* Icon */}
                      <div className="text-4xl flex-shrink-0">{milestone.icon}</div>
                    </div>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex md:w-0 justify-center">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full opacity-20 group-hover:opacity-40" />
                    <div className="relative w-6 h-6 bg-background border-4 border-primary rounded-full" />
                  </div>
                </div>

                {/* Right content (desktop odd items) */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>

        {/* Timeline footer */}
        <div className="mt-16 text-center p-8 rounded-2xl bg-gradient-to-r from-primary/5 to-accent/5 border border-border/50">
          <h3 className="text-2xl font-bold mb-2">What&apos;s Next?</h3>
          <p className="text-foreground-secondary max-w-2xl mx-auto">
            We&apos;re committed to continuing our mission of advancing scientific discovery through innovation, collaboration, and cutting-edge technology.
          </p>
        </div>
      </div>
    </section>
  );
}
