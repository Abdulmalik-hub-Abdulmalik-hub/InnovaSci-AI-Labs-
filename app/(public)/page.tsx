import Link from "next/link";
import { ArrowRight, FlaskConical, Globe, GraduationCap, Award, Monitor, Brain, Zap, Users, BookOpen, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Product data for preview
const products = [
  {
    name: "InnovaChem LabSuite",
    slug: "innovachem-labsuite",
    icon: FlaskConical,
    description: "Open-source virtual chemistry platform for researchers and educators.",
    status: "published",
  },
  {
    name: "InnovaSci Virtual Labs",
    slug: "innovasci-virtual-labs",
    icon: Globe,
    description: "High-fidelity VR-supported virtual labs covering STEAM, Engineering, and more.",
    status: "published",
  },
  {
    name: "InnovaSci Open University",
    slug: "innovasci-open-university",
    icon: GraduationCap,
    description: "Decentralized distance-learning institutional portal for global education access.",
    status: "published",
  },
  {
    name: "InnovaSci Open Academy",
    slug: "innovasci-open-academy",
    icon: Award,
    description: "Skill-accelerator platform providing certified courses for career advancement.",
    status: "published",
  },
  {
    name: "InnovaSci Smart CBT",
    slug: "innovasci-smart-cbt",
    icon: Monitor,
    description: "Scalable subscription-based computer-based testing platform for assessments.",
    status: "published",
  },
  {
    name: "InnovaAI Research Assistant",
    slug: "innovasci-research-assistant",
    icon: Brain,
    description: "AI-powered research assistant for scientific literature review and hypothesis generation.",
    status: "Coming Soon",
  },
];

const stats = [
  { label: "Active Researchers", value: "50,000+", icon: Users },
  { label: "Research Papers", value: "12,000+", icon: BookOpen },
  { label: "Platform Deployments", value: "500+", icon: Rocket },
  { label: "Countries", value: "45+", icon: Globe },
];

const features = [
  {
    title: "AI-Powered Research",
    description: "Leverage cutting-edge machine learning to accelerate scientific discovery and automate tedious research tasks.",
    icon: Brain,
  },
  {
    title: "Virtual Laboratories",
    description: "Access high-fidelity virtual labs from anywhere, reducing costs and expanding access to quality scientific education.",
    icon: FlaskConical,
  },
  {
    title: "Global Collaboration",
    description: "Connect with researchers and educators worldwide through our decentralized, open platform infrastructure.",
    icon: Users,
  },
  {
    title: "Open Innovation",
    description: "Build on our open-source foundations, customize solutions, and contribute to advancing scientific tools for all.",
    icon: Zap,
  },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-dark" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-float delay-200" />
          <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-gradient-end/20 rounded-full blur-3xl animate-float delay-400" />
        </div>

        <div className="container-wide relative z-10 py-20">
          <div className="max-w-4xl">
            <Badge variant="outline" className="mb-6 text-sm px-4 py-1">
              <Zap className="w-3 h-3 mr-2 text-primary" />
              Pioneering the Future of Scientific Research
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="gradient-text">Intelligence</span>
              <br />
              at the Speed of Science
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
              Empowering the next era of discovery by integrating precision-engineered AI with empirical scientific research.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products">
                <Button size="lg" className="group">
                  Explore Products
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-border flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-background-secondary border-y border-border">
        <div className="container-wide">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="w-8 h-8 mx-auto mb-4 text-primary" />
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container-wide">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Our Approach</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Redefining Scientific Discovery
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine deep scientific expertise with cutting-edge AI technology to create tools that accelerate research and expand access to quality scientific education.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature) => (
              <Card key={feature.title} className="card-hover bg-card/50 backdrop-blur border-border/50">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center mb-6 shadow-glow">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview Section */}
      <section className="py-24 bg-background-secondary">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
            <div>
              <Badge variant="secondary" className="mb-4">Our Products</Badge>
              <h2 className="text-4xl md:text-5xl font-bold">
                Research & Education Tools
              </h2>
            </div>
            <Link href="/products">
              <Button variant="outline" className="group">
                View All Products
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(0, 6).map((product) => (
              <Link key={product.slug} href={`/products/${product.slug}`}>
                <Card className="card-hover h-full bg-card/50 backdrop-blur border-border/50 group">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <product.icon className="w-6 h-6 text-primary" />
                      </div>
                      {product.status === "published" ? (
                        <Badge variant="success">Published</Badge>
                      ) : (
                        <Badge variant="warning">{product.status}</Badge>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {product.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-dark" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl" />
        </div>

        <div className="container-wide relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Research?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of researchers and educators using InnovaSci tools to advance scientific discovery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="group">
                  Contact Us
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/team">
                <Button size="lg" variant="outline">
                  Meet Our Team
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}