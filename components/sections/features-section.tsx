import { Brain, FlaskConical, Users, Zap, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    title: "AI-Powered Research",
    description: "Leverage cutting-edge machine learning to accelerate scientific discovery and automate research tasks.",
    icon: Brain,
    gradient: "from-primary to-blue-600",
  },
  {
    title: "Virtual Laboratories",
    description: "Access high-fidelity virtual labs from anywhere, reducing costs and expanding educational access.",
    icon: FlaskConical,
    gradient: "from-blue-600 to-accent",
  },
  {
    title: "Global Collaboration",
    description: "Connect with researchers and educators worldwide through our decentralized, open platform.",
    icon: Users,
    gradient: "from-accent to-green-500",
  },
  {
    title: "Open Innovation",
    description: "Build on our open-source foundations, customize solutions, and contribute to scientific progress.",
    icon: Zap,
    gradient: "from-green-500 to-primary",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container-wide">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Built for Scientific Excellence
          </h2>
          <p className="text-xl text-foreground-secondary max-w-3xl">
            Our platform combines industry-leading technology with researcher-centric design to accelerate discovery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-background-secondary/50 border-border/50 hover:border-border"
              >
                {/* Gradient overlay on hover */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 bg-gradient-to-br ${feature.gradient}`}
                />

                <CardContent className="p-8 relative z-10">
                  <div className="mb-6 inline-flex p-3 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 group-hover:from-primary/20 group-hover:to-accent/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>

                  <h3 className="text-2xl font-bold mb-3 text-foreground">
                    {feature.title}
                  </h3>

                  <p className="text-foreground-secondary mb-6 leading-relaxed">
                    {feature.description}
                  </p>

                  <div className="flex items-center text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Learn more
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
