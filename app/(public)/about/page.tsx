import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Zap, Target, Lightbulb, Heart, Users, Globe, FlaskConical, Award } from "lucide-react";

const milestones = [
  { year: "2018", title: "Founded", description: "InnovaSci AI Labs was founded with a vision to transform scientific research through AI." },
  { year: "2019", title: "First Product", description: "Launched InnovaChem LabSuite as an open-source virtual chemistry platform." },
  { year: "2020", title: "Virtual Labs", description: "Introduced VR-supported virtual laboratories for immersive scientific education." },
  { year: "2021", title: "Global Expansion", description: "Expanded to serve research institutions and universities across 30+ countries." },
  { year: "2022", title: "AI Research", description: "Launched AI-powered research assistant tools for literature review and hypothesis generation." },
  { year: "2023", title: "Open University", description: "Introduced decentralized distance-learning platform for global education access." },
  { year: "2024", title: "Industry Leader", description: "Recognized as a leader in AI-powered scientific research and education technology." },
];

const values = [
  {
    icon: Zap,
    title: "Innovation",
    description: "We push the boundaries of what&apos;s possible, continuously developing new solutions that advance scientific discovery.",
  },
  {
    icon: Target,
    title: "Precision",
    description: "Every tool we build is designed with scientific accuracy and reliability at its core.",
  },
  {
    icon: Lightbulb,
    title: "Accessibility",
    description: "We democratize access to scientific research tools, making them available to researchers and educators worldwide.",
  },
  {
    icon: Heart,
    title: "Impact",
    description: "We measure our success by the real-world impact our technologies have on advancing human knowledge.",
  },
];

const teamStats = [
  { value: "150+", label: "Team Members" },
  { value: "40%", label: "PhD Holders" },
  { value: "25+", label: "Countries Represented" },
  { value: "50+", label: "Research Publications" },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-dark" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        </div>

        <div className="container-wide relative z-10">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-6">About Us</Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Pioneering the Future of
              <span className="gradient-text"> Scientific Research</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              InnovaSci AI Labs was founded with a singular mission: to accelerate scientific discovery through the intelligent application of AI technology.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">Our Mission</Badge>
              <h2 className="text-4xl font-bold mb-6">
                Empowering Discovery Through AI
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We believe that the integration of artificial intelligence with empirical scientific research will unlock discoveries that were previously impossible. Our platform empowers researchers, educators, and students worldwide to conduct experiments, analyze data, and share knowledge in ways that were never before possible.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From virtual chemistry laboratories to AI-powered research assistants, we&apos;re building the tools that will define the next century of scientific advancement.
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-primary rounded-3xl blur-2xl opacity-20" />
              <div className="relative bg-card rounded-3xl p-8 border border-border">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-6 rounded-2xl bg-background-secondary">
                    <Globe className="w-10 h-10 mx-auto mb-3 text-primary" />
                    <div className="text-2xl font-bold">45+</div>
                    <div className="text-sm text-muted-foreground">Countries</div>
                  </div>
                  <div className="text-center p-6 rounded-2xl bg-background-secondary">
                    <Users className="w-10 h-10 mx-auto mb-3 text-accent" />
                    <div className="text-2xl font-bold">50K+</div>
                    <div className="text-sm text-muted-foreground">Researchers</div>
                  </div>
                  <div className="text-center p-6 rounded-2xl bg-background-secondary">
                    <FlaskConical className="w-10 h-10 mx-auto mb-3 text-success" />
                    <div className="text-2xl font-bold">500+</div>
                    <div className="text-sm text-muted-foreground">Institutions</div>
                  </div>
                  <div className="text-center p-6 rounded-2xl bg-background-secondary">
                    <Award className="w-10 h-10 mx-auto mb-3 text-warning" />
                    <div className="text-2xl font-bold">12K+</div>
                    <div className="text-sm text-muted-foreground">Papers Enabled</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-background-secondary">
        <div className="container-wide">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Our Values</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              What Drives Us Forward
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <Card key={value.title} className="bg-card border-border">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-6 shadow-glow">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm" dangerouslySetInnerHTML={{ __html: value.description }} />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Stats Section */}
      <section className="py-24">
        <div className="container-wide">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {teamStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-5xl md:text-6xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-background-secondary">
        <div className="container-wide">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Our Journey</Badge>
            <h2 className="text-4xl md:text-5xl font-bold">
              Milestones in Innovation
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-[22px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-gradient-end" />

              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div
                    key={milestone.year}
                    className={`relative flex items-start gap-8 ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-[14px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full gradient-bg shadow-glow z-10" />

                    {/* Content */}
                    <div className={`flex-1 ml-12 md:ml-0 ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'}`}>
                      <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}