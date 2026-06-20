import Link from "next/link";
import { FlaskConical, Globe, GraduationCap, Award, Monitor, Brain, ArrowRight, Lock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const products = [
  {
    name: "InnovaChem LabSuite",
    slug: "innovachem-labsuite",
    icon: FlaskConical,
    description: "Open-source virtual chemistry platform for researchers and educators.",
    status: "published",
    features: ["Interactive simulations", "Real-time collaboration", "Mobile-friendly"],
  },
  {
    name: "InnovaSci Virtual Labs",
    slug: "innovasci-virtual-labs",
    icon: Globe,
    description: "High-fidelity VR-supported virtual labs covering STEAM, Engineering, and more.",
    status: "published",
    features: ["VR-enabled", "200+ experiments", "Assessment tools"],
  },
  {
    name: "InnovaSci Open University",
    slug: "innovasci-open-university",
    icon: GraduationCap,
    description: "Decentralized distance-learning institutional portal for global education access.",
    status: "published",
    features: ["1000+ courses", "Global access", "Credentials"],
  },
  {
    name: "InnovaSci Open Academy",
    slug: "innovasci-open-academy",
    icon: Award,
    description: "Skill-accelerator platform providing certified courses for career advancement.",
    status: "published",
    features: ["Industry-aligned", "Certifications", "Job placement"],
  },
  {
    name: "InnovaSci Smart CBT",
    slug: "innovasci-smart-cbt",
    icon: Monitor,
    description: "Scalable subscription-based computer-based testing platform for assessments.",
    status: "published",
    features: ["Adaptive testing", "Analytics", "Multi-language"],
  },
  {
    name: "InnovaAI Research Assistant",
    slug: "innovasci-research-assistant",
    icon: Brain,
    description: "AI-powered research assistant for scientific literature review and hypothesis generation.",
    status: "Coming Soon",
    features: ["AI-powered", "Literature mining", "Hypothesis generation"],
  },
];

export function ProductsSection() {
  return (
    <section className="py-20 md:py-32 bg-background-secondary/50">
      <div className="container-wide">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Complete Product Ecosystem
          </h2>
          <p className="text-xl text-foreground-secondary max-w-3xl">
            Six complementary platforms designed to accelerate scientific research, education, and innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product, index) => {
            const Icon = product.icon;
            const isComingSoon = product.status === "Coming Soon";

            return (
              <Link key={index} href={`/products/${product.slug}`}>
                <Card className="group relative h-full overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-background border-border/50 hover:border-primary/50">
                  {/* Hover gradient overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-primary/5 to-accent/5 transition-opacity duration-300" />

                  <CardContent className="p-8 flex flex-col h-full relative z-10">
                    {/* Header */}
                    <div className="mb-6 flex items-start justify-between">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 group-hover:from-primary/20 group-hover:to-accent/20 transition-colors">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      {isComingSoon && (
                        <Lock className="w-4 h-4 text-foreground-secondary/50" />
                      )}
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold mb-2 text-foreground">
                      {product.name}
                    </h3>

                    <p className="text-sm text-foreground-secondary mb-6 flex-grow leading-relaxed">
                      {product.description}
                    </p>

                    {/* Features */}
                    <div className="mb-6 flex flex-wrap gap-2">
                      {product.features.slice(0, 2).map((feature, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                      {product.features.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{product.features.length - 2} more
                        </Badge>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-border/50 group-hover:border-primary/30 transition-colors">
                      <Badge variant={isComingSoon ? "default" : "outline"}>
                        {product.status}
                      </Badge>
                      {!isComingSoon && (
                        <ArrowRight className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
